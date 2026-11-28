import { NextResponse } from "next/server";
import { z } from "zod";
import { presets } from "@/lib/catalog";

export const runtime = "nodejs";

const schema = z.object({
  brief: z.string().trim().min(20).max(12000),
  preset: z.enum(["corporate", "luxury", "web3", "real-estate", "fashion"]),
});

const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
}[char]!));

function makeSite(brief: string, presetId: z.infer<typeof schema>["preset"]) {
  const preset = presets.find((item) => item.id === presetId)!;
  const cleanBrief = brief.replace(/\s+/g, " ").trim();
  const title = cleanBrief.split(/[.!?]/)[0].slice(0, 64) || "A better way forward";
  const safeTitle = escapeHtml(title);
  const safeBrief = escapeHtml(cleanBrief);
  const palettes = {
    corporate: { bg: "#f3f5f1", ink: "#17231d", accent: "#54745e", muted: "#66736a", surface: "#e5ebe4" },
    luxury: { bg: "#f2eee7", ink: "#26211b", accent: "#a48355", muted: "#766d61", surface: "#e8e0d4" },
    web3: { bg: "#0b0c13", ink: "#f4f2ff", accent: "#a99aff", muted: "#a5a2b7", surface: "#171827" },
    "real-estate": { bg: "#f0eee8", ink: "#252923", accent: "#858b70", muted: "#77796f", surface: "#e4e1d7" },
    fashion: { bg: "#f4f2ee", ink: "#171717", accent: "#9d8f80", muted: "#77716a", surface: "#e9e5df" },
  }[presetId];
  const sections = [
    ["A clearer point of view", "Thoughtful work. Meaningful outcomes.", "We bring clarity, craft and intention to every detail—so the things that matter stand out."],
    ["Made around your ambition", "Built to move you forward.", "A considered approach, shaped around your goals and designed to make every interaction count."],
    ["The difference is in the details", "Less noise. More substance.", "From the first impression to the final detail, every choice has a reason and every experience has a purpose."],
  ];
  const cards = sections.map((item, i) => `<article class="feature"><span class="eyebrow">0${i + 1} / OUR APPROACH</span><h3>${item[1]}</h3><p>${item[2]}</p></article>`).join("");
  const dark = presetId === "web3";
  const font = presetId === "luxury" || presetId === "fashion" ? "Georgia, 'Times New Roman', serif" : "Inter, ui-sans-serif, system-ui, sans-serif";
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="${safeBrief.slice(0, 155)}"><title>${safeTitle}</title>
<style>
:root{color-scheme:${dark ? "dark" : "light"};--bg:${palettes.bg};--ink:${palettes.ink};--accent:${palettes.accent};--muted:${palettes.muted};--surface:${palettes.surface};--font:${font}}
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--ink);font-family:var(--font);-webkit-font-smoothing:antialiased}a{color:inherit;text-decoration:none}.wrap{width:min(1160px,calc(100% - 48px));margin:auto}.nav{height:88px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}.brand{font-size:15px;font-weight:700;letter-spacing:.12em}.navlinks{display:flex;gap:30px;font:11px Arial,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}.pill{display:inline-flex;padding:15px 22px;background:var(--ink);color:var(--bg);border-radius:2px;font:11px Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase}.hero{min-height:680px;display:grid;grid-template-columns:1.05fr .95fr;align-items:center;gap:6vw;padding:90px 0}.eyebrow{font:10px Arial,sans-serif;letter-spacing:.19em;text-transform:uppercase;color:var(--accent)}h1{font-size:clamp(54px,7.3vw,104px);line-height:.98;letter-spacing:-.065em;font-weight:500;margin:26px 0 30px;max-width:740px}.lead{font:16px/1.8 Arial,sans-serif;color:var(--muted);max-width:480px;margin-bottom:36px}.visual{height:500px;background:var(--surface);position:relative;overflow:hidden;display:flex;align-items:center;justify-content:center}.orb{width:62%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,color-mix(in srgb,var(--accent) 55%,white),var(--accent) 45%,color-mix(in srgb,var(--accent) 25%,var(--ink)) 78%);filter:saturate(.75);box-shadow:0 40px 100px color-mix(in srgb,var(--ink) 18%,transparent)}.visual:after{content:"";position:absolute;inset:12%;border:1px solid color-mix(in srgb,var(--ink) 20%,transparent);transform:rotate(-12deg)}.manifesto{padding:110px 0;border-top:1px solid color-mix(in srgb,var(--ink) 12%,transparent)}.manifesto h2{font-size:clamp(36px,5vw,64px);line-height:1.08;letter-spacing:-.05em;font-weight:500;max-width:760px;margin:20px 0}.manifesto p{font:14px/1.8 Arial,sans-serif;color:var(--muted);max-width:560px}.features{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;padding:0 0 120px}.feature{background:var(--surface);padding:34px;min-height:270px}.feature h3{font-size:26px;line-height:1.1;font-weight:500;letter-spacing:-.04em;margin:55px 0 16px}.feature p{font:13px/1.8 Arial,sans-serif;color:var(--muted)}.cta{background:var(--ink);color:var(--bg);padding:90px 0}.cta h2{font-size:clamp(40px,6vw,76px);line-height:1;letter-spacing:-.06em;font-weight:500;max-width:700px;margin:20px 0 30px}.cta .pill{background:var(--accent);color:white}.footer{padding:30px 0;display:flex;justify-content:space-between;color:var(--muted);font:10px Arial,sans-serif;letter-spacing:.1em;text-transform:uppercase}
@media(max-width:760px){.wrap{width:min(100% - 36px,560px)}.nav{height:72px}.navlinks{display:none}.hero{grid-template-columns:1fr;padding:70px 0;gap:42px;min-height:0}.visual{height:340px;grid-row:1}.hero-copy{grid-row:2}h1{font-size:clamp(52px,14vw,76px)}.manifesto{padding:75px 0}.features{grid-template-columns:1fr;padding-bottom:75px}.feature{min-height:220px}.feature h3{margin-top:38px}.cta{padding:70px 0}.footer{gap:18px;flex-direction:column}}
</style></head><body>
<header class="wrap nav"><a class="brand" href="#">STUDIO / ${escapeHtml(preset.name.toUpperCase())}</a><nav class="navlinks"><a href="#approach">Approach</a><a href="#work">What we do</a><a href="#contact">Contact</a></nav><a class="pill" href="#contact">Start a conversation ↗</a></header>
<main><section class="wrap hero"><div class="hero-copy"><span class="eyebrow">A considered way forward</span><h1>${safeTitle}</h1><p class="lead">${safeBrief}</p><a class="pill" href="#contact">Discover the difference ↗</a></div><div class="visual" aria-label="Abstract art direction"><div class="orb"></div></div></section>
<section class="wrap manifesto" id="approach"><span class="eyebrow">01 / The philosophy</span><h2>Good work should feel as considered as it looks.</h2><p>We believe the best experiences are clear, distinctive and built with intention. Every detail should make the next step feel natural.</p></section>
<section class="wrap features" id="work">${cards}</section>
<section class="cta" id="contact"><div class="wrap"><span class="eyebrow">A new chapter starts here</span><h2>Let's make something that matters.</h2><a class="pill" href="mailto:hello@example.com">Get in touch ↗</a></div></section></main>
<footer class="wrap footer"><span>© ${new Date().getFullYear()} Studio. All rights reserved.</span><span>Designed with intention · ${escapeHtml(preset.name)}</span></footer></body></html>`;
  return { html, title, preset: preset.name };
}

export async function POST(request: Request) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: "Add a brief of at least 20 characters and choose an art direction." }, { status: 400 });
    const site = makeSite(parsed.data.brief, parsed.data.preset);
    return NextResponse.json({ ...site, engine: "Site Forge Design Engine", mode: "No-key generation" });
  } catch (error) {
    console.error("Site Forge generation error", error);
    return NextResponse.json({ error: "The website could not be generated. Please try again." }, { status: 500 });
  }
}
