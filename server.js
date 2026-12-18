'use strict';

const http = require('node:http');
const fs = require('node:fs/promises');
const path = require('node:path');

const ROOT = __dirname;
const HOST = process.env.HOST || '127.0.0.1';
const PORT = Number(process.env.PORT || 4173);
const MAX_BODY_BYTES = 64 * 1024;
const MAX_MESSAGES = 30;
const MAX_MESSAGE_LENGTH = 6000;
const MODEL = process.env.OPENAI_MODEL || 'gpt-4o-mini';
const publicFiles = new Set(['/index.html', '/styles.css', '/app.js']);
const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
};
const languages = {
  ar: 'Arabic',
  bn: 'Bengali',
  de: 'German',
  en: 'English',
  es: 'Spanish',
  fr: 'French',
  hi: 'Hindi',
  it: 'Italian',
  ja: 'Japanese',
  pt: 'Portuguese',
  ru: 'Russian',
  zh: 'Chinese',
};

function sendJson(response, status, data) {
  response.writeHead(status, {
    'Cache-Control': 'no-store',
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
  });
  response.end(JSON.stringify(data));
}

async function readJson(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      const error = new Error('Request body is too large.');
      error.status = 413;
      throw error;
    }
    chunks.push(chunk);
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    const error = new Error('Request body must be valid JSON.');
    error.status = 400;
    throw error;
  }
}

function validateChatRequest(body) {
  if (!body || !Array.isArray(body.messages) || body.messages.length === 0 || body.messages.length > MAX_MESSAGES) {
    return { error: 'Send between 1 and 30 chat messages.' };
  }

  const messages = [];
  for (const message of body.messages) {
    if (!message || !['user', 'assistant'].includes(message.role) || typeof message.content !== 'string') {
      return { error: 'Each message must have a user or assistant role and text content.' };
    }
    const content = message.content.trim();
    if (!content || content.length > MAX_MESSAGE_LENGTH) {
      return { error: `Each message must contain between 1 and ${MAX_MESSAGE_LENGTH} characters.` };
    }
    messages.push({ role: message.role, content });
  }
  if (messages.at(-1).role !== 'user') {
    return { error: 'The latest chat message must be from the user.' };
  }

  const requestedLanguage = body.language || 'auto';
  if (requestedLanguage !== 'auto' && !Object.hasOwn(languages, requestedLanguage)) {
    return { error: 'Choose a supported response language or use automatic detection.' };
  }

  return { messages, language: requestedLanguage };
}

async function handleChat(request, response) {
  if (!process.env.OPENAI_API_KEY) {
    sendJson(response, 503, {
      error: {
        code: 'ai_not_configured',
        message: 'AI chat is not configured yet. Add OPENAI_API_KEY to the server environment and restart the server.',
      },
    });
    return;
  }

  if (!request.headers['content-type']?.includes('application/json')) {
    sendJson(response, 415, { error: { code: 'unsupported_media_type', message: 'Send a JSON request.' } });
    return;
  }

  let body;
  try {
    body = await readJson(request);
  } catch (error) {
    sendJson(response, error.status || 400, { error: { code: 'invalid_request', message: error.message } });
    return;
  }

  const validated = validateChatRequest(body);
  if (validated.error) {
    sendJson(response, 400, { error: { code: 'invalid_request', message: validated.error } });
    return;
  }

  const languageInstruction = validated.language === 'auto'
    ? 'Detect the language of the latest user message and reply in that same language. Continue naturally in the user’s language, including Hindi and other languages; switch only when the user does.'
    : `Reply in ${languages[validated.language]}, unless the user explicitly asks you to use another language.`;
  const messages = [
    {
      role: 'system',
      content: `You are Rahul AI, a helpful, accurate conversational assistant. ${languageInstruction} Answer the user's actual question directly, adapt to the full conversation context, and do not invent facts or claim to have used tools you did not use. If you are unsure, say so clearly.`,
    },
    ...validated.messages,
  ];

  let providerResponse;
  try {
    providerResponse = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ model: MODEL, messages, temperature: 0.7, max_tokens: 1200 }),
      signal: AbortSignal.timeout(45_000),
    });
  } catch (error) {
    const timedOut = error.name === 'TimeoutError' || error.name === 'AbortError';
    sendJson(response, timedOut ? 504 : 502, {
      error: {
        code: timedOut ? 'provider_timeout' : 'provider_unavailable',
        message: timedOut ? 'The AI provider took too long to respond. Please try again.' : 'The AI provider could not be reached. Please try again shortly.',
      },
    });
    return;
  }

  if (!providerResponse.ok) {
    const status = providerResponse.status === 429 ? 429 : 502;
    const code = providerResponse.status === 401 ? 'provider_auth_failed' : providerResponse.status === 429 ? 'provider_rate_limited' : 'provider_error';
    const message = providerResponse.status === 401
      ? 'The AI provider rejected the server credentials. Check OPENAI_API_KEY.'
      : providerResponse.status === 429
        ? 'The AI provider is rate-limiting requests. Please wait a moment and retry.'
        : 'The AI provider returned an error. Please try again shortly.';
    console.error(`AI provider request failed with status ${providerResponse.status}.`);
    sendJson(response, status, { error: { code, message } });
    return;
  }

  let result;
  try {
    result = await providerResponse.json();
  } catch {
    sendJson(response, 502, { error: { code: 'invalid_provider_response', message: 'The AI provider returned an unreadable response.' } });
    return;
  }

  const reply = result.choices?.[0]?.message?.content;
  if (typeof reply !== 'string' || !reply.trim()) {
    sendJson(response, 502, { error: { code: 'empty_provider_response', message: 'The AI provider returned an empty answer. Please retry.' } });
    return;
  }

  sendJson(response, 200, { reply: reply.trim() });
}

async function handleStatic(request, response, pathname) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD', 'X-Content-Type-Options': 'nosniff' });
    response.end();
    return;
  }

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }
  const publicPath = decodedPath === '/' ? '/index.html' : decodedPath;
  if (!publicFiles.has(publicPath)) {
    response.writeHead(404);
    response.end();
    return;
  }

  try {
    const filePath = path.join(ROOT, publicPath.slice(1));
    const file = await fs.readFile(filePath);
    response.writeHead(200, {
      'Cache-Control': 'no-store',
      'Content-Type': contentTypes[path.extname(filePath)] || 'application/octet-stream',
      'Referrer-Policy': 'same-origin',
      'X-Content-Type-Options': 'nosniff',
    });
    response.end(request.method === 'HEAD' ? undefined : file);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'EISDIR') {
      response.writeHead(404);
      response.end('Not found.');
      return;
    }
    console.error('Unable to serve a static file.', error);
    response.writeHead(500);
    response.end('Unable to serve this file.');
  }
}

const server = http.createServer(async (request, response) => {
  let pathname;
  try {
    pathname = new URL(request.url, `http://${HOST}`).pathname;
  } catch {
    response.writeHead(400);
    response.end();
    return;
  }

  if (pathname === '/api/health' && request.method === 'GET') {
    sendJson(response, 200, { ok: true, aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
    return;
  }
  if (pathname === '/api/chat' && request.method === 'POST') {
    await handleChat(request, response);
    return;
  }
  if (pathname.startsWith('/api/')) {
    sendJson(response, 404, { error: { code: 'not_found', message: 'API route not found.' } });
    return;
  }
  await handleStatic(request, response, pathname);
});

server.listen(PORT, HOST, () => {
  console.log(`Rahul AI server listening on http://${HOST}:${PORT}`);
});
