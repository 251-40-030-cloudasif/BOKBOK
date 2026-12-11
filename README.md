# বকবক — BOKBOK AI Studio

A playful Bengali-first AI chatbot interface for a Web Engineering Lab project.

**Live website:** https://bokbok-ai.vercel.app

## Features

- Responsive, motion-rich UI with dark/light mode
- Conversation history saved locally in the browser; search, rename and delete chats
- Text composer, voice-to-text (in supported browsers), local file/media selection and previews
- Copy responses and regenerate
- Server-side OpenAI API integration (requires configuration)

## Run locally

The frontend is plain HTML/CSS/JavaScript. Open `index.html` in a local web server to preview the UI. The AI endpoint is a Vercel Node.js serverless function at `api/chat.js`; run with Vercel CLI for API support.

## Configure AI

In the Vercel project dashboard, set the server-side environment variable `OPENAI_API_KEY`, then redeploy. Optionally set `OPENAI_MODEL` (default `gpt-4o-mini`). **Never commit an API key to GitHub.**

## Current limitations

- Text AI replies need a valid OpenAI API key and API billing.
- File/photo/video selections are local previews only. Upload, processing and multimodal AI analysis are **not** connected.
- Voice input depends on browser speech recognition and microphone permission.
- Chat history is kept in the browser's localStorage, not synced across devices.
- WordPress integration is a separate assignment step.

## Deployment

Uses static `index.html` plus `api/chat.js` on Vercel. No frontend build step is required.
