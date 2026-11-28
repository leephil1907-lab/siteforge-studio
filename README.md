# Site Forge

**From a creative brief to a multi-page website project.**

Site Forge is a browser-based website generator with a built-in deterministic design engine. It does not require Anthropic, an API key, a model subscription or a separately hosted LLM.

## Current capabilities

- Five curated art directions: Corporate, Luxury, Web3, Real Estate and Fashion.
- Brief-aware industry routing for property, fashion, technology, hospitality and general businesses.
- Generates four connected pages: Home, About, Services and Contact.
- Shared visual system, navigation, responsive layouts and page-specific content.
- Live Home-page preview inside the studio.
- Downloadable ZIP containing all generated HTML pages and a README.
- Server-side input validation and HTML escaping.
- No third-party AI provider dependency or secret environment variables.

## Stack

Next.js 15 · React 19 · Tailwind CSS 4 · TypeScript · Zod · JSZip · Lucide

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Generation engine

The built-in engine is deterministic. It interprets the brief using lightweight industry rules and combines the result with the selected design direction to produce a real, multi-page website project. It does not call a hosted language model and is not represented as an LLM.

The API returns the generated page files and a ZIP archive. The downloaded project can be opened locally or uploaded to a static web host. Replace the sample contact email before publishing.

## Deploy on Render

Connect this repository as a Node Web Service.

- Build command: `npm install && npm run build`
- Start command: `npm start`
- Health check: `/`
- Required API keys: none

The service binds to `0.0.0.0` and uses the platform-provided port.

## Next milestones

- Multi-page visual preview and page switching.
- Editable content and design controls.
- Real image selection and asset management.
- Export to a complete React/Next.js project.
- Optional hosted inference adapter, without provider lock-in.

Do not describe planned features as shipped until implemented and tested.
