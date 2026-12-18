# Rahul AI

A mobile-first, dark-themed prototype for an AI workspace with chat, image and video creation, document research, voice, localized plan pricing, account screens, and an owner dashboard.

## Run locally

Run the backend server from this folder. It serves the website and the `/api/chat` endpoint; the API key remains on the server:

```sh
cp .env.example .env
# Set OPENAI_API_KEY in .env; never put the key in browser code.
node --env-file=.env server.js
```

Then visit `http://127.0.0.1:4173`. The server binds to localhost by default.

There is no build step or dependency installation. AI chat calls OpenAI Chat Completions through the backend, supports automatic language matching and optional language selection, and stores successful messages in this browser's local storage. Chat history is device-local and can be cleared with **New chat**. Set `OPENAI_MODEL` in `.env` to select a compatible model. The API key is read only by `server.js`; `.env` is ignored by Git.

Image/video generation, research answers, authentication, usage figures, and admin metrics remain illustrative prototype features and are not backed by services.
