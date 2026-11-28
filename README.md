# Site Forge

**Forge exceptional digital experiences.**

Site Forge is a focused, browser-based creative website studio. Describe a client project, choose one of five art directions, and receive a detailed website blueprint from your selected model provider.

## First version
- One-screen brief-to-blueprint workflow
- Five curated presets: Corporate, Luxury, Web3, Real Estate, Fashion
- Ten reusable page-architecture sections
- Claude (default), OpenRouter and Ollama provider options
- Mobile-first, performance-aware design guidance

## Stack
Next.js 15 · React 19 · Tailwind CSS 4 · TypeScript · Lucide · Zod · Anthropic SDK

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Model providers

Set `ANTHROPIC_API_KEY` for Claude. Optional providers use `OPENROUTER_API_KEY` and `OPENROUTER_MODEL`, or `OLLAMA_BASE_URL` and `OLLAMA_MODEL`. Provider keys must only be configured as server environment variables, never exposed to the browser.

For Ollama, the model server must be reachable from the deployed application. A phone-local Ollama instance is not automatically reachable by Render.

## Deploy on Render

Create a **Web Service** from this repository. Build command: `npm install && npm run build`. Start command: `npm start`. Runtime: Node. Add the provider API key in Render environment settings. The app listens on `0.0.0.0` and uses the port supplied by the platform.

## Current scope
The generator currently returns a structured website blueprint, not a fully compiled/exported website. The component registry, live section previews, source-code export and visual QA pipeline are planned follow-on milestones.
