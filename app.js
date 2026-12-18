/* Rahul AI prototype: UI components are local; replace the service adapters below with API calls. */
const icons = {
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8z"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  film: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v18M17 3v18M3 8h4m-4 8h4m10-8h4m-4 8h4"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8m-8 4h8"/>',
  wave: '<path d="M2 10v4m4-8v12m4-16v20m4-14v8m4-12v16m4-12v8"/>',
  sparkle: '<path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2L19 14z"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/>',
  dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="m18 6-12 12M6 6l12 12"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5m5-5v12"/>',
  play: '<path d="m7 4 14 8-14 8z"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2m-7 9v3m-4 0h8"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20m-10-10a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5m-5 5V3"/>',
  copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  refresh: '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 17 5l3 2M4 17l3 2a7 7 0 0 0 11.4-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  more: '<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>',
};
const icon = (name, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.sparkle}</svg>`;

const translations = {
  en: {
    'nav.home': 'Overview', 'nav.chat': 'AI Chat', 'nav.image': 'Image studio', 'nav.video': 'Video studio',
    'nav.research': 'Research & PDF', 'nav.voice': 'Voice assistant', 'nav.plans': 'Plans & billing',
    greeting: 'Good evening, Rahul', welcome: 'A little imagination goes a long way.', create: 'Start creating',
  },
  hi: {
    'nav.home': 'डैशबोर्ड', 'nav.chat': 'AI चैट', 'nav.image': 'इमेज स्टूडियो', 'nav.video': 'वीडियो स्टूडियो',
    'nav.research': 'रिसर्च और PDF', 'nav.voice': 'वॉइस असिस्टेंट', 'nav.plans': 'प्लान और बिलिंग',
    greeting: 'शुभ संध्या, राहुल', welcome: 'थोड़ी सी कल्पना बहुत आगे ले जाती है।', create: 'बनाना शुरू करें',
  },
};
const pageNames = {
  home: 'Overview', chat: 'AI Chat', image: 'Image studio', video: 'Video studio',
  research: 'Research & PDF', voice: 'Voice assistant', plans: 'Plans & billing', admin: 'Owner admin',
};
const prices = {
  INR: { mark: '₹', free: '0', starter: '99', pro: '199', period: '/month' },
  USD: { mark: '$', free: '0', starter: '1.19', pro: '2.39', period: '/month' },
  EUR: { mark: '€', free: '0', starter: '1.09', pro: '2.19', period: '/month' },
  GBP: { mark: '£', free: '0', starter: '0.99', pro: '1.79', period: '/month' },
  AED: { mark: 'د.إ', free: '0', starter: '4.49', pro: '8.99', period: '/month' },
};
const flags = { INR: '🇮🇳', USD: '🇺🇸', EUR: '🇪🇺', GBP: '🇬🇧', AED: '🇦🇪' };
const CHAT_STORAGE_KEY = 'rahul-ai.chat-history.v1';
const MAX_STORED_CHAT_MESSAGES = 200;
const state = { page: 'home', currency: 'INR', language: 'en', authMode: 'signup', listening: false, attachedFile: null, chatHistory: loadChatHistory(), chatLanguage: 'auto', chatSending: false, aiVerified: false };
const pageContainer = document.querySelector('#page-container');

const mockStudioServices = {
  async generateImage(prompt) { await delay(900); return { title: prompt.slice(0, 58) || 'A little daydream' }; },
  async generateVideo(prompt) { await delay(1000); return { title: prompt.slice(0, 58) || 'A little daydream' }; },
  async answerResearch(prompt, filename) {
    await delay(500);
    return filename
      ? `I’ve reviewed “${filename}”. Here’s a quick summary: the document introduces its main topic, highlights the key findings, and outlines practical next steps. Ask me about any specific section to explore it further.`
      : `Here’s a concise research starting point for “${prompt}”: explore the core ideas, compare a few reliable perspectives, and note the strongest evidence. Add a PDF to get answers grounded in your own documents.`;
  },
};
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const safe = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const t = (key) => translations[state.language][key] || key;

function loadChatHistory() {
  try {
    const stored = JSON.parse(localStorage.getItem(CHAT_STORAGE_KEY) || '[]');
    if (!Array.isArray(stored)) throw new TypeError('Chat history must be a list.');
    return stored
      .filter((message) => message && ['user', 'assistant'].includes(message.role) && typeof message.content === 'string')
      .map((message) => ({ role: message.role, content: message.content.slice(0, 6000) }))
      .slice(-MAX_STORED_CHAT_MESSAGES);
  } catch (error) {
    console.warn('Saved chat history could not be read.', error);
    return [];
  }
}
function saveChatHistory() {
  state.chatHistory = state.chatHistory.slice(-MAX_STORED_CHAT_MESSAGES);
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(state.chatHistory));
    return true;
  } catch (error) {
    console.error('Could not save chat history.', error);
    toast('Your reply arrived, but chat history could not be saved in this browser.');
    return false;
  }
}
function appendChatMessage(role, content) {
  const message = document.createElement('div');
  message.className = `chat-message ${role}`;
  if (role === 'assistant') {
    const mark = document.createElement('span');
    mark.className = 'assistant-mark';
    mark.innerHTML = icon('sparkle');
    message.append(mark);
  }
  const text = document.createElement('p');
  text.textContent = content;
  message.append(text);
  document.querySelector('#chat-messages').append(message);
  return message;
}
function renderChatHistory() {
  const container = document.querySelector('#chat-messages');
  if (!container) return;
  container.replaceChildren();
  if (state.chatHistory.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'chat-empty-state';
    empty.innerHTML = `${icon('sparkle')}<strong>A fresh conversation</strong><span>Ask anything to get started. Your messages and replies will stay here on this device.</span>`;
    container.append(empty);
    return;
  }
  state.chatHistory.forEach(({ role, content }) => appendChatMessage(role, content));
  container.scrollTop = container.scrollHeight;
}
async function updateChatStatus() {
  if (state.chatSending) return;
  const status = document.querySelector('#chat-status');
  if (!status) return;
  try {
    const response = await fetch('/api/health', { headers: { Accept: 'application/json' } });
    if (!response.ok) throw new Error('Chat service status is unavailable.');
    const data = await response.json();
    if (!status.isConnected || state.chatSending) return;
    status.textContent = data.aiConfigured
      ? state.aiVerified ? 'AI response verified' : 'API configured · first reply pending'
      : 'Server API key not configured';
    status.dataset.state = data.aiConfigured ? 'ready' : 'unconfigured';
  } catch (error) {
    if (!status.isConnected || state.chatSending) return;
    status.textContent = 'AI server unavailable';
    status.dataset.state = 'error';
    console.error('Unable to check AI chat status.', error);
  }
}

function renderHome() {
  return `
    <div class="page-heading">
      <div><div class="eyebrow">THURSDAY, DECEMBER 18</div><h1>${t('greeting')} <span style="color:#aaa5ff">✦</span></h1><p>${t('welcome')} Pick a tool and let’s make something wonderful.</p></div>
      <button class="button button-primary" data-page="chat">${icon('sparkle')} ${t('create')}</button>
    </div>
    <section class="hero-card">
      <div class="hero-copy"><div class="hero-kicker"><i></i> YOUR CREATIVE CO-PILOT</div><h2>Big ideas start with a <span>little spark.</span></h2><p>Think it, make it, bring it to life — all in one space.</p><div class="hero-actions"><button class="button button-primary" data-page="chat">${icon('message')} Start a conversation</button><button class="button button-quiet" data-page="image">Explore tools <span>→</span></button></div></div>
      <div class="hero-visual" aria-hidden="true"><div class="orb"></div><div class="orbit"></div><div class="orbit orbit-two"></div><span class="star star-one">✦</span><span class="star star-two">✧</span></div><div class="hero-bottom"></div>
    </section>
    <div class="section-row"><div><h2 class="section-title">Your creative toolkit</h2><p class="section-subtitle">A little help for whatever you’re dreaming up.</p></div><button class="text-link" data-page="plans">See all features →</button></div>
    <div class="tools-grid">
      ${toolCard('message', 'tone-blue', 'AI Chat', 'Brainstorm, write, and think out loud.', 'chat')}
      ${toolCard('image', 'tone-pink', 'Image studio', 'Turn a few words into a whole world.', 'image')}
      ${toolCard('film', 'tone-cyan', 'Video studio', 'Make a moving story from your idea.', 'video')}
      ${toolCard('file', 'tone-green', 'Research & PDF', 'Get the useful bits, faster.', 'research')}
      ${toolCard('wave', 'tone-orange', 'Voice assistant', 'Just say what’s on your mind.', 'voice')}
    </div>
    <div class="lower-grid">
      <section class="panel"><div class="panel-header"><div><h3>Recently created</h3><small>Your ideas, right where you left them.</small></div><button class="text-link" data-page="chat">View all →</button></div>
        <div class="recent-list">
          ${recentItem('message', 'A weekend in Jaipur', 'AI Chat · Just now', 'Just now')}
          ${recentItem('image', 'Monsoon over the old city', 'Image studio · Yesterday', 'Yesterday')}
          ${recentItem('file', 'The little guide to mindful work', 'Research · 2 days ago', '2 days')}
        </div>
      </section>
      <section class="panel"><div class="panel-header"><div><h3>Your free plan</h3><small>A fresh start, every month.</small></div><span class="activity-chip"><i></i> Active</span></div>
        <div class="usage-body"><div class="usage-line"><span>AI conversations</span><span>7 <span style="color:#59627d">/</span> 20</span></div><div class="progress"><span style="width:35%"></span></div><div class="usage-line" style="margin-top:19px"><span>Creative generations</span><span>3 <span style="color:#59627d">/</span> 10</span></div><div class="progress"><span style="width:30%;background:linear-gradient(90deg,#61c9b1,#85e0c3)"></span></div><p class="usage-note">Your monthly allowance resets on January 1.</p></div>
      </section>
    </div>`;
}
function toolCard(iconName, tone, title, copy, target) {
  return `<button class="tool-card" data-page="${target}"><span class="icon-circle ${tone}">${icon(iconName)}</span><strong>${title}</strong><p>${copy}</p><span class="tool-arrow">↗</span></button>`;
}
function recentItem(iconName, title, meta, time) {
  return `<div class="recent-item"><span class="recent-icon">${icon(iconName)}</span><span class="recent-copy"><strong>${title}</strong><small>${meta}</small></span><span class="recent-time">${time}</span></div>`;
}
function heading(kicker, title, copy, button = '') {
  return `<div class="page-heading"><div><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${copy}</p></div>${button}</div>`;
}
function renderChat() {
  return `${heading('A THOUGHTFUL CONVERSATION', 'A good idea starts anywhere.', 'Ask a question, untangle a thought, or just say hello.')}
    <div class="chat-layout">
      <section class="content-card chat-panel">
        <div class="chat-header"><div class="model-select"><i class="model-dot"></i><strong>Rahul AI Assistant</strong></div><div class="chat-header-actions"><small id="chat-status" aria-live="polite">Checking AI connection…</small><button class="button button-quiet chat-new-button" type="button" data-action="clear-chat">New chat</button></div></div>
        <div class="chat-messages" id="chat-messages" aria-live="polite" aria-relevant="additions text"></div>
        <form class="chat-composer" id="chat-form"><div class="composer-box"><textarea id="chat-input" rows="1" maxlength="6000" placeholder="Ask anything, or type / for inspiration…" aria-label="Your message"></textarea><button class="send-button" type="submit" aria-label="Send message">${icon('send')}</button></div><p class="composer-footnote">Rahul AI can make mistakes. Trust your judgment, too.</p></form>
      </section>
      <aside class="page-stack">
        <section class="content-card"><div class="panel-header"><div><h3>A little inspiration</h3><small>Try one of these to get started.</small></div></div><div class="suggestion-list">
          <button class="suggestion" data-prompt="Help me write a warm note to a friend">${icon('message')} Write something lovely</button>
          <button class="suggestion" data-prompt="Give me three fresh ideas for a creative project">${icon('sparkle')} Find a fresh perspective</button>
          <button class="suggestion" data-prompt="Help me make a simple plan for this week">${icon('check')} Make a little plan</button>
          <button class="suggestion" data-prompt="Explain a tricky idea in simple words">${icon('book')} Learn something new</button>
        </div></section>
        <section class="content-card card-pad"><div class="card-label">Conversation settings <small>Personalize your chat</small></div><div class="setting-row"><label class="setting-pill">Tone <select aria-label="Choose tone"><option>Friendly</option><option>Professional</option><option>Playful</option></select></label><label class="setting-pill">Language <select id="chat-language" aria-label="Choose response language"><option value="auto">Auto-detect</option><option value="en">English</option><option value="hi">हिन्दी</option><option value="es">Español</option><option value="fr">Français</option><option value="bn">বাংলা</option><option value="ar">العربية</option><option value="de">Deutsch</option><option value="pt">Português</option><option value="it">Italiano</option><option value="ja">日本語</option><option value="zh">中文</option><option value="ru">Русский</option></select></label></div></section>
      </aside>
    </div>`;
}
function renderImageStudio() {
  return `${heading('MAKE SOMETHING WONDERFUL', 'Picture it. Then make it.', 'A little description is all it takes to bring a new world to life.', '<button class="button button-quiet" data-action="history">◷ My creations</button>')}
    <div class="page-split">
      <section class="page-stack">
        <div class="content-card card-pad"><div class="card-label">Describe your image <small>Be as specific as you like</small></div><textarea class="prompt-input" id="image-prompt" placeholder="A dreamy watercolor of a tiny tea shop on a rainy Jaipur street, warm lanterns glowing…"></textarea>
          <div class="input-tools"><div class="setting-row"><label class="setting-pill">Style <select><option>Dreamy</option><option>Photorealistic</option><option>Watercolor</option><option>Editorial</option></select></label><label class="setting-pill">Size <select><option>Square</option><option>Portrait</option><option>Landscape</option></select></label></div><button class="button button-primary" id="generate-image">${icon('sparkle')} Create image</button></div>
        </div>
        <div class="content-card card-pad"><div class="card-label">A few little tips</div><p style="margin:0;color:#838ca7;font-size:10px;line-height:1.75">Try describing the subject, the setting, and the mood. “Golden-hour light,” “soft watercolor,” or “a quiet, cozy feeling” can help set the scene.</p><div class="setting-row" style="margin-top:13px"><button class="setting-pill prompt-chip" data-prompt="A cozy little bookshop tucked into a Paris side street, warm window light, dreamy illustration">Cozy & warm</button><button class="setting-pill prompt-chip" data-prompt="A tiny cabin above the clouds at sunrise, soft pastel colors, storybook art">Storybook</button></div></div>
      </section>
      <section class="content-card output-panel" id="image-output"><div class="empty-orbit">${icon('image')}</div><h3>Your next favorite image</h3><p>Describe what you’re imagining and your creation will appear here.</p></section>
    </div>`;
}
function renderVideoStudio() {
  return `${heading('TELL A MOVING STORY', 'Your idea, in motion.', 'Build a short video from a simple prompt, one scene at a time.')}
    <div class="page-split">
      <section class="page-stack">
        <div class="content-card card-pad"><div class="card-label">What’s the story? <small>Keep it simple to start</small></div><textarea class="prompt-input" id="video-prompt" placeholder="A quiet train ride through the mountains at sunrise, gentle and cinematic…"></textarea>
          <div class="input-tools"><div class="setting-row"><label class="setting-pill">Duration <select><option>15 seconds</option><option>30 seconds</option><option>60 seconds</option></select></label><label class="setting-pill">Format <select><option>Landscape</option><option>Portrait</option><option>Square</option></select></label></div><button class="button button-primary" id="generate-video">${icon('film')} Storyboard it</button></div>
        </div>
        <div class="content-card card-pad"><div class="card-label">Your story, scene by scene</div><div class="timeline"><div class="timeline-segment"><strong>01 · The beginning</strong><span>Set the scene</span></div><div class="timeline-segment"><strong>02 · The moment</strong><span>Build the feeling</span></div><div class="timeline-segment"><strong>03 · The ending</strong><span>Leave a little wonder</span></div></div></div>
      </section>
      <section class="content-card output-panel" id="video-output"><div class="empty-orbit">${icon('film')}</div><h3>Every good story moves</h3><p>Your storyboard and a preview will show up here once you describe your idea.</p></section>
    </div>`;
}
function renderResearch() {
  return `${heading('FIND THE GOOD STUFF', 'A little less searching.', 'Explore a question or get the useful bits from a document.')}
    <div class="page-split">
      <section class="page-stack">
        <div class="content-card card-pad"><div class="card-label">Ask your research question <small>We’ll get you started</small></div><textarea class="prompt-input" id="research-prompt" placeholder="What are some simple ways to make a small apartment feel more spacious?"></textarea>
          <div class="input-tools"><span class="input-hint">Answers are a starting point — check important facts.</span><button class="button button-primary" id="research-submit">${icon('search')} Explore this</button></div>
        </div>
        <div class="content-card card-pad"><div class="card-label">Ground answers in your own documents <small>PDF, up to 20 MB</small></div><label class="upload-zone" for="pdf-upload"><input id="pdf-upload" type="file" accept="application/pdf,.pdf" /><span><span class="upload-icon">${icon('upload')}</span><strong>Drop a PDF here, or browse files</strong><small>Only your selected file is used in this prototype.</small></span></label><div id="attached-file"></div></div>
      </section>
      <section class="content-card output-panel" id="research-output"><div class="empty-orbit">${icon('book')}</div><h3>Curiosity, meet clarity.</h3><p>Ask a question or add a PDF, and your notes will appear here.</p></section>
    </div>`;
}
function renderVoice() {
  return `${heading('A VOICE THAT THINKS WITH YOU', 'Talk it out.', 'Say what’s on your mind. Your voice assistant is here to listen.')}
    <section class="content-card voice-card"><div class="voice-orb" id="voice-orb">${icon('wave')}</div><div class="voice-wave" id="voice-wave">${'<span></span>'.repeat(13)}</div><h2 id="voice-title">A little room to think.</h2><p id="voice-description">Tap the button and start talking. You can ask a question, share an idea, or just think out loud.</p><button class="button button-primary" id="voice-toggle">${icon('mic')} Start talking</button><div class="voice-status" id="voice-status">Your microphone stays off until you choose to start.</div></section>
    <div class="section-row"><div><h2 class="section-title">You can talk about anything</h2><p class="section-subtitle">A few gentle ways to get the conversation going.</p></div></div>
    <div class="tools-grid">${toolCard('sparkle','tone-blue','Find some inspiration','Explore an idea you haven’t quite named yet.','chat')}${toolCard('book','tone-green','Learn something new','Ask for a simple, human explanation.','research')}${toolCard('check','tone-pink','Think through a plan','Talk through what’s next, one step at a time.','chat')}</div>`;
}
function renderPlans() {
  const p = prices[state.currency];
  return `${heading('A PLAN THAT FEELS RIGHT', 'Start free. Grow when you’re ready.', 'Choose what works for you — no surprises, and no pressure.')}
    <div class="pricing-grid">
      ${planCard('Free', 'A lovely place to begin.', p.free, 'Your starting point', ['20 AI conversations each month','10 creative generations','Chat, research, and voice tools'], false)}
      ${planCard('Starter', 'For the ideas you can’t stop having.', p.starter, 'Billed monthly · cancel anytime', ['Everything in Free','150 AI conversations each month','50 image and video creations','More room for your PDFs'], true)}
      ${planCard('Pro', 'For when inspiration just keeps coming.', p.pro, 'Billed monthly · cancel anytime', ['Everything in Starter','Unlimited AI conversations','200 image and video creations','Priority access to new tools'], false)}
    </div>
    <p class="plan-note">Prices shown in ${state.currency}. You can change your country or currency from the top of the page.</p>`;
}
function planCard(name, description, amount, billing, features, featured) {
  const price = prices[state.currency];
  return `<article class="plan-card ${featured ? 'featured' : ''}">${featured ? '<span class="plan-tag">A little more popular</span>' : ''}<div class="plan-name">${name}</div><div class="plan-description">${description}</div><div class="plan-price">${price.mark}${amount}<small> ${price.period}</small></div><div class="plan-billing">${billing}</div><button class="button ${featured ? 'button-primary' : 'button-secondary'}" data-plan="${name}">${name === 'Free' ? 'Your current plan' : `Choose ${name}`}</button><ul class="plan-features">${features.map((feature) => `<li><span class="check">✓</span>${feature}</li>`).join('')}</ul></article>`;
}
function renderAdmin() {
  return `${heading('RAHUL AI CONTROL ROOM', 'A quick look behind the curtain.', 'A tidy little view of how things are going.') }
    <div class="admin-banner">${icon('shield')} Owner view · Prototype data only. Connect an authenticated admin service before using with real users.</div>
    <div class="admin-stat-grid">
      ${statCard('Total users','12,840','↗ 12.8% this month','')}${statCard('Monthly revenue','₹ 1,42,780','↗ 8.2% this month','')}${statCard('Active today','2,416','↗ 4.3% this week','')}${statCard('AI requests','84.2k','All systems feeling good','neutral')}
    </div>
    <div class="lower-grid" style="grid-template-columns:minmax(0,1.2fr) minmax(265px,.8fr);margin-top:0">
      <section class="panel"><div class="panel-header"><div><h3>A little growth over time</h3><small>New accounts, last 7 days</small></div><label class="setting-pill"><select aria-label="Select chart period"><option>Last 7 days</option><option>Last 30 days</option></select></label></div><div class="chart-wrap"><svg class="chart" viewBox="0 0 520 132" preserveAspectRatio="none" role="img" aria-label="User signups chart"><defs><linearGradient id="chart-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8982f2" stop-opacity=".24"/><stop offset="1" stop-color="#8982f2" stop-opacity="0"/></linearGradient></defs><path class="chart-grid" d="M36 17H516M36 47H516M36 77H516M36 107H516"/><text class="chart-label" x="0" y="20">600</text><text class="chart-label" x="0" y="50">400</text><text class="chart-label" x="0" y="80">200</text><text class="chart-label" x="0" y="110">0</text><path class="chart-fill" d="M36 91 C64 89,71 79,104 82 S151 61,183 68 S229 74,264 49 S313 61,346 43 S389 51,423 30 S474 38,516 16V108H36Z"/><path class="chart-line" d="M36 91 C64 89,71 79,104 82 S151 61,183 68 S229 74,264 49 S313 61,346 43 S389 51,423 30 S474 38,516 16"/><text class="chart-label" x="36" y="128">Mon</text><text class="chart-label" x="112" y="128">Tue</text><text class="chart-label" x="190" y="128">Wed</text><text class="chart-label" x="270" y="128">Thu</text><text class="chart-label" x="348" y="128">Fri</text><text class="chart-label" x="428" y="128">Sat</text><text class="chart-label" x="505" y="128">Sun</text></svg></div></section>
      <section class="panel"><div class="panel-header"><div><h3>Recent activity</h3><small>A few things that just happened.</small></div><button class="text-link" data-action="activity">View all →</button></div><div class="recent-list">${recentItem('grid','New member joined','Free plan · Mumbai','2 min')}${recentItem('sparkle','Pro plan subscribed','Monthly · Starter','14 min')}${recentItem('file','PDF assistant used','Research tool · 3 pages','32 min')}</div></section>
    </div>
    <section class="panel" style="margin-top:15px"><div class="panel-header"><div><h3>People in your workspace</h3><small>A glimpse at the community</small></div><button class="button button-quiet" data-action="export">${icon('download')} Export</button></div><div style="overflow-x:auto"><table class="admin-table"><thead><tr><th>Member</th><th>Plan</th><th>Joined</th><th>Status</th></tr></thead><tbody><tr><td><span class="user-cell"><i class="table-avatar">AK</i> Aanya Kapoor</span></td><td>Starter</td><td>Today</td><td><span class="table-status">Active</span></td></tr><tr><td><span class="user-cell"><i class="table-avatar" style="background:#5b3e50">VS</i> Vikram Shah</span></td><td>Free</td><td>Today</td><td><span class="table-status">Active</span></td></tr><tr><td><span class="user-cell"><i class="table-avatar" style="background:#384a64">PM</i> Priya Mehta</span></td><td>Pro</td><td>Yesterday</td><td><span class="table-status pending">Trial</span></td></tr></tbody></table></div></section>`;
}
function statCard(label, value, change, type) {
  return `<div class="stat-card"><div class="stat-top"><span>${label}</span>${icon('more')}</div><div class="stat-value">${value}</div><div class="stat-change ${type}">${change}</div></div>`;
}

const renderers = { home: renderHome, chat: renderChat, image: renderImageStudio, video: renderVideoStudio, research: renderResearch, voice: renderVoice, plans: renderPlans, admin: renderAdmin };
function renderPage() {
  pageContainer.innerHTML = renderers[state.page]();
  document.querySelector('#current-page').textContent = pageNames[state.page];
  document.querySelectorAll('.nav-link').forEach((item) => item.classList.toggle('active', item.dataset.page === state.page));
  if (state.page === 'chat') {
    renderChatHistory();
    document.querySelector('#chat-input').disabled = state.chatSending;
    document.querySelector('#chat-form button[type="submit"]').disabled = state.chatSending;
    document.querySelector('.chat-new-button').disabled = state.chatSending;
    updateChatStatus();
  }
  pageContainer.focus({ preventScroll: true });
}
function toast(message) {
  const item = document.createElement('div');
  item.className = 'toast';
  item.innerHTML = `<i></i><span>${safe(message)}</span>`;
  document.querySelector('#toast-region').append(item);
  window.setTimeout(() => item.remove(), 3200);
}
function navigate(page) {
  if (!renderers[page]) return;
  state.page = page;
  renderPage();
  document.querySelector('#sidebar').classList.remove('open');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openModal(mode = 'signup') {
  setAuthMode(mode);
  document.querySelector('#modal-backdrop').hidden = false;
  document.querySelector('#auth-name').closest('.form-label').hidden = mode === 'login';
  document.querySelector('#auth-form [name="password"]').autocomplete = mode === 'login' ? 'current-password' : 'new-password';
  document.querySelector('#auth-name').required = mode !== 'login';
  document.querySelector('#modal-title').innerHTML = mode === 'login' ? 'Good to have<br /><span>you back.</span>' : 'Welcome to your<br /><span>creative space.</span>';
  document.querySelector('.auth-submit').innerHTML = mode === 'login' ? 'Sign in to Rahul AI <span>→</span>' : 'Create your free account <span>→</span>';
  document.querySelector(mode === 'login' ? '#auth-form [name="email"]' : '#auth-name').focus();
}
function setAuthMode(mode) {
  state.authMode = mode;
  document.querySelectorAll('.auth-tab').forEach((tab) => tab.classList.toggle('active', tab.dataset.auth === mode));
}
function handlePageClick(event) {
  const pageButton = event.target.closest('[data-page]');
  if (pageButton) { navigate(pageButton.dataset.page); return; }
  const suggestion = event.target.closest('[data-prompt]');
  if (suggestion) {
    const prompt = suggestion.dataset.prompt;
    if (state.page === 'image') document.querySelector('#image-prompt').value = prompt;
    else {
      navigate('chat');
      document.querySelector('#chat-input').value = prompt;
      document.querySelector('#chat-input').focus();
    }
    return;
  }
  const plan = event.target.closest('[data-plan]');
  if (plan) { plan.dataset.plan === 'Free' ? toast('You’re already enjoying the Free plan.') : toast(`${plan.dataset.plan} is ready for you — sign in to continue.`); if (plan.dataset.plan !== 'Free') openModal('signup'); return; }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'export') toast('Your prototype report is ready to export once connected to a workspace.');
  else if (action === 'activity') toast('You’re all caught up on recent activity.');
  else if (action === 'history') toast('Your new creations will be saved here after you sign in.');
  else if (action === 'clear-chat') {
    state.chatHistory = [];
    let historyCleared = true;
    try {
      localStorage.removeItem(CHAT_STORAGE_KEY);
    } catch (error) {
      historyCleared = false;
      console.error('Could not clear saved chat history.', error);
      toast('The visible conversation was cleared, but saved history could not be removed.');
    }
    renderChatHistory();
    if (historyCleared) toast('Started a new conversation.');
    return;
  }
  else if (action === 'retry-chat') {
    const message = event.target.closest('[data-retry-prompt]')?.dataset.retryPrompt;
    if (message) sendChatMessage(message, { retry: true });
    return;
  }
  const resultAction = event.target.closest('[data-result]')?.dataset.result;
  if (resultAction === 'download') toast('Your creation is ready to download.');
  if (resultAction === 'regenerate') toast('Try adjusting your description to create another variation.');
  if (resultAction === 'copy') toast('Creation details copied.');
  if (event.target.closest('.play-button')) toast('Video preview ready — real playback will connect to your video service.');
}
async function submitChat(event) {
  event.preventDefault();
  const input = document.querySelector('#chat-input');
  await sendChatMessage(input.value.trim());
}
async function sendChatMessage(prompt, { retry = false } = {}) {
  if (!prompt || state.chatSending) return;
  const input = document.querySelector('#chat-input');
  const sendButton = document.querySelector('#chat-form button[type="submit"]');
  const messages = document.querySelector('#chat-messages');
  const status = document.querySelector('#chat-status');
  if (!retry) appendChatMessage('user', prompt);
  input.value = '';
  state.chatSending = true;
  sendButton.disabled = true;
  input.disabled = true;
  const clearButton = document.querySelector('.chat-new-button');
  if (clearButton) clearButton.disabled = true;
  const pending = document.createElement('div');
  pending.className = 'chat-message assistant pending-response';
  pending.innerHTML = `<span class="assistant-mark">${icon('sparkle')}</span><span class="loading-indicator" role="status">Thinking…</span>`;
  messages.append(pending);
  messages.scrollTop = messages.scrollHeight;
  if (status && status.isConnected) {
    status.textContent = 'Waiting for the AI response…';
    status.dataset.state = 'loading';
  }

  try {
    const conversation = [...state.chatHistory, { role: 'user', content: prompt }].slice(-30);
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ messages: conversation, language: state.chatLanguage }),
    });
    let data;
    try {
      data = await response.json();
    } catch {
      throw new Error('The chat server returned an unreadable response. Please retry.');
    }
    if (!response.ok) throw new Error(data.error?.message || `AI request failed (${response.status}). Please retry.`);
    if (typeof data.reply !== 'string' || !data.reply.trim()) throw new Error('The AI returned an empty answer. Please retry.');

    pending.remove();
    state.chatHistory.push({ role: 'user', content: prompt }, { role: 'assistant', content: data.reply.trim() });
    saveChatHistory();
    if (document.querySelector('#chat-messages') === messages) appendChatMessage('assistant', data.reply.trim());
    else renderChatHistory();
    state.aiVerified = true;
    const currentStatus = document.querySelector('#chat-status');
    if (currentStatus) {
      currentStatus.textContent = 'AI response verified';
      currentStatus.dataset.state = 'ready';
    }
  } catch (error) {
    pending.remove();
    if (messages.isConnected) {
      const failure = document.createElement('div');
      failure.className = 'chat-error';
      const message = document.createElement('p');
      message.textContent = error.message || 'The AI request failed. Please try again.';
      const retryButton = document.createElement('button');
      retryButton.type = 'button';
      retryButton.className = 'text-link';
      retryButton.dataset.action = 'retry-chat';
      retryButton.dataset.retryPrompt = prompt;
      retryButton.textContent = 'Retry';
      failure.append(message, retryButton);
      messages.append(failure);
      messages.scrollTop = messages.scrollHeight;
    } else {
      toast(error.message || 'The AI request failed. Please try again.');
    }
    const currentStatus = document.querySelector('#chat-status');
    if (currentStatus) {
      currentStatus.textContent = 'AI request failed';
      currentStatus.dataset.state = 'error';
    }
  } finally {
    state.chatSending = false;
    const currentInput = document.querySelector('#chat-input');
    const currentSendButton = document.querySelector('#chat-form button[type="submit"]');
    const currentClearButton = document.querySelector('.chat-new-button');
    if (currentSendButton) currentSendButton.disabled = false;
    if (currentInput) {
      currentInput.disabled = false;
      currentInput.focus();
    }
    if (currentClearButton) currentClearButton.disabled = false;
  }
}
async function generateImage() {
  const prompt = document.querySelector('#image-prompt').value.trim();
  if (!prompt) { toast('Add a little description first, and we’ll make it real.'); document.querySelector('#image-prompt').focus(); return; }
  const button = document.querySelector('#generate-image');
  button.disabled = true; button.innerHTML = 'Creating your image…';
  await mockStudioServices.generateImage(prompt);
  const output = document.querySelector('#image-output');
  output.classList.remove('output-panel'); output.classList.add('card-pad');
  output.innerHTML = `<div class="output-image"><div class="artwork"><span class="artwork-orb"></span><span class="artwork-caption">a little imagination, made visible</span></div></div><div class="output-meta"><span>${safe(prompt.slice(0,43))}${prompt.length > 43 ? '…' : ''}</span><span class="result-actions"><button data-result="regenerate">↻ Try again</button><button data-result="download">↓ Save</button></span></div>`;
  button.disabled = false; button.innerHTML = `${icon('sparkle')} Create image`;
}
async function generateVideo() {
  const prompt = document.querySelector('#video-prompt').value.trim();
  if (!prompt) { toast('Tell us a little about the story you want to bring to life.'); document.querySelector('#video-prompt').focus(); return; }
  const button = document.querySelector('#generate-video');
  button.disabled = true; button.textContent = 'Building your storyboard…';
  await mockStudioServices.generateVideo(prompt);
  const output = document.querySelector('#video-output');
  output.classList.remove('output-panel'); output.classList.add('card-pad');
  output.innerHTML = `<div class="video-stage"><button class="play-button" aria-label="Preview video">${icon('play')}</button></div><div class="output-meta"><span>${safe(prompt.slice(0,43))}${prompt.length > 43 ? '…' : ''}</span><span class="result-actions"><button data-result="download">↓ Save storyboard</button></span></div>`;
  button.disabled = false; button.innerHTML = `${icon('film')} Storyboard it`;
}
async function submitResearch(event) {
  event.preventDefault();
  const prompt = document.querySelector('#research-prompt').value.trim();
  if (!prompt && !state.attachedFile) { toast('Ask a question or add a PDF to get started.'); return; }
  const button = document.querySelector('#research-submit');
  button.disabled = true; button.textContent = 'Gathering some thoughts…';
  const answer = await mockStudioServices.answerResearch(prompt, state.attachedFile?.name);
  const output = document.querySelector('#research-output');
  output.classList.remove('output-panel'); output.classList.add('card-pad');
  output.innerHTML = `<div class="eyebrow" style="margin-bottom:13px">A FIRST LOOK</div><h3 style="margin:0 0 10px;font-size:15px">Here’s a place to start.</h3><p style="max-width:none;color:#b1bad0;font-size:11px;line-height:1.8;text-align:left">${safe(answer)}</p><div class="activity-chip" style="margin-top:13px"><i></i> ${state.attachedFile ? `Based on ${safe(state.attachedFile.name)}` : 'A helpful starting point'}</div>`;
  button.disabled = false; button.innerHTML = `${icon('search')} Explore this`;
}
function toggleVoice() {
  state.listening = !state.listening;
  const orb = document.querySelector('#voice-orb');
  const wave = document.querySelector('#voice-wave');
  const button = document.querySelector('#voice-toggle');
  document.querySelector('#voice-title').textContent = state.listening ? 'I’m listening.' : 'A little room to think.';
  document.querySelector('#voice-description').textContent = state.listening ? 'Go ahead — say what’s on your mind. Tap stop when you’re finished.' : 'Tap the button and start talking. You can ask a question, share an idea, or just think out loud.';
  document.querySelector('#voice-status').textContent = state.listening ? 'Microphone access is not requested in this prototype.' : 'Your microphone stays off until you choose to start.';
  orb.classList.toggle('listening', state.listening); wave.classList.toggle('active', state.listening);
  button.innerHTML = state.listening ? `${icon('close')} Stop listening` : `${icon('mic')} Start talking`;
}
function updateLocale() {
  state.currency = document.querySelector('#currency-select').value;
  document.querySelector('#locale-flag').textContent = flags[state.currency];
  if (state.page === 'plans') renderPage();
}
function updateLanguage() {
  state.language = state.language === 'en' ? 'hi' : 'en';
  const toggle = document.querySelector('#language-toggle');
  toggle.classList.toggle('hindi', state.language === 'hi');
  toggle.innerHTML = state.language === 'en' ? 'हि <span>EN</span>' : '<span>हि</span> EN';
  document.documentElement.lang = state.language;
  document.querySelectorAll('[data-copy]').forEach((el) => { el.textContent = t(el.dataset.copy); });
  if (state.page === 'home') renderPage();
  toast(state.language === 'hi' ? 'हिन्दी चुनी गई — कुछ इंटरफ़ेस टेक्स्ट का अनुवाद किया गया है।' : 'English selected.');
}

document.addEventListener('click', handlePageClick);
document.querySelector('#currency-select').addEventListener('change', updateLocale);
document.querySelector('#language-toggle').addEventListener('click', updateLanguage);
pageContainer.addEventListener('change', (event) => {
  if (event.target.id === 'chat-language') state.chatLanguage = event.target.value;
});
document.querySelector('#mobile-menu').addEventListener('click', () => document.querySelector('#sidebar').classList.toggle('open'));
document.querySelector('#open-login').addEventListener('click', () => openModal('login'));
document.querySelector('#profile-button').addEventListener('click', () => openModal('login'));
document.querySelector('#close-modal').addEventListener('click', () => { document.querySelector('#modal-backdrop').hidden = true; });
document.querySelector('#modal-backdrop').addEventListener('click', (event) => { if (event.target.id === 'modal-backdrop') event.currentTarget.hidden = true; });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') { document.querySelector('#modal-backdrop').hidden = true; document.querySelector('#sidebar').classList.remove('open'); }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); navigate('chat'); document.querySelector('#chat-input')?.focus(); }
});
document.querySelectorAll('.auth-tab').forEach((tab) => tab.addEventListener('click', () => openModal(tab.dataset.auth)));
document.querySelector('#auth-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  toast(state.authMode === 'login' ? `Welcome back, ${data.get('email')}. Authentication is ready to connect.` : `Your Rahul AI account is ready to set up.`);
  document.querySelector('#modal-backdrop').hidden = true;
});
pageContainer.addEventListener('submit', (event) => {
  if (event.target.id === 'chat-form') submitChat(event);
  if (event.target.id === 'research-form') submitResearch(event);
});
pageContainer.addEventListener('click', (event) => {
  if (event.target.closest('#generate-image')) generateImage();
  if (event.target.closest('#generate-video')) generateVideo();
  if (event.target.closest('#research-submit')) submitResearch(event);
  if (event.target.closest('#voice-toggle')) toggleVoice();
});
pageContainer.addEventListener('change', (event) => {
  if (event.target.id !== 'pdf-upload') return;
  const file = event.target.files?.[0];
  if (!file) return;
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) { toast('Please choose a PDF file.'); event.target.value = ''; return; }
  if (file.size > 20 * 1024 * 1024) { toast('That PDF is over 20 MB. Try a smaller file.'); event.target.value = ''; return; }
  state.attachedFile = file;
  document.querySelector('#attached-file').innerHTML = `<div class="document-row" style="margin-top:10px"><span class="recent-icon">${icon('file')}</span><span><strong>${safe(file.name)}</strong><small>${(file.size / (1024 * 1024)).toFixed(2)} MB · Ready to explore</small></span><button id="remove-pdf" aria-label="Remove PDF">×</button></div>`;
});
pageContainer.addEventListener('click', (event) => {
  if (!event.target.closest('#remove-pdf')) return;
  state.attachedFile = null;
  document.querySelector('#attached-file').innerHTML = '';
  document.querySelector('#pdf-upload').value = '';
});
document.querySelectorAll('[data-icon]').forEach((el) => { el.innerHTML = icon(el.dataset.icon); });
renderPage();
