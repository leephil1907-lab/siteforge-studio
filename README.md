# Site Forge

**From a creative brief to a real website.**

Site Forge is a browser-based website generator with a built-in deterministic design engine. It requires no Anthropic account, API key, model subscription or separately hosted LLM.

## What works now

- Five curated art directions: Corporate, Luxury, Web3, Real Estate and Fashion.
- Brief-driven generation of a complete, standalone HTML website.
- Responsive layout with navigation, hero, editorial introduction, feature cards and contact CTA.
- Live in-app preview using an isolated iframe.
- Downloadable HTML output that can be hosted on any static web host.
- Server-side input validation and HTML escaping.
- No third-party AI provider dependency and no secret environment variables required.

## Stack

Next.js 15 · React 19 · Tailwind CSS 4 · TypeScript · Zod · Lucide

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Generation engine

The current built-in engine is deterministic: it turns the supplied brief and selected art direction into a real responsive website without calling a hosted language model. This keeps the product usable with zero provider setup and predictable operating costs. It is not represented as an LLM.

The generation API is provider-independent. A future hosted inference adapter can be added without changing the user's workflow or requiring Anthropic.

## Deploy on Render

Connect this repository as a Node Web Service.

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Health check: `/`
- Required API keys: none

The service binds to `0.0.0.0` and uses the platform-provided port.

## Current boundary

The generated deliverable is a self-contained HTML website. Multi-page project generation, richer component libraries, image asset generation, visual editing and export to a complete framework project are future milestones. Do not describe those features as shipped until implemented and tested.
