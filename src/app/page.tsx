"use client";

import { useMemo, useState } from "react";
import { Aperture, ArrowUpRight, Check, Download, Eye, Layers3, Monitor, Palette, RefreshCw, Smartphone, WandSparkles } from "lucide-react";
import { presets, sections } from "@/lib/catalog";

type Preset = typeof presets[number]["id"];
type Editor = { title:string; description:string; email:string; background:string; accent:string; ink:string; homeHeadline:string; aboutHeadline:string; servicesHeadline:string; contactHeadline:string };
type Project = { files:Record<string,string>; zipBase64:string; title:string; preset:string };

const pageNames = ["index.html","about.html","services.html","contact.html"];
const labels:Record<string,string> = {"index.html":"Home","about.html":"About","services.html":"Services","contact.html":"Contact"};
const initialEditor:Editor = { title:"", description:"", email:"hello@example.com", background:"#f2eee7", accent:"#a48355", ink:"#26211b", homeHeadline:"Considered in every detail.", aboutHeadline:"Good work begins with a better question.", servicesHeadline:"Thoughtful work, made useful.", contactHeadline:"Every good thing starts with a conversation." };

export default function Home() {
  const [brief,setBrief] = useState("");
  const [preset,setPreset] = useState<Preset>("luxury");
  const [editor,setEditor] = useState<Editor>(initialEditor);
  const [project,setProject] = useState<Project|null>(null);
  const [activePage,setActivePage] = useState("index.html");
  const [activeTab,setActiveTab] = useState<"create"|"edit"|"structure">("create");
  const [device,setDevice] = useState<"desktop"|"mobile">("desktop");
  const [generating,setGenerating] = useState(false);
  const [error,setError] = useState("");
  const selected = useMemo(()=>presets.find(p=>p.id===preset)!,[preset]);

  function updateEditor<K extends keyof Editor>(key:K,value:Editor[K]) {
    setEditor(current=>({...current,[key]:value}));
  }

  async function forge(settings:Editor, chosenPreset:Preset, currentBrief:string) {
    setGenerating(true); setError("");
    try {
      const response = await fetch("/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
        brief:currentBrief,preset:chosenPreset,
        editor:{title:settings.title||undefined,description:settings.description||undefined,email:settings.email||undefined,background:settings.background,accent:settings.accent,ink:settings.ink,homeHeadline:settings.homeHeadline,aboutHeadline:settings.aboutHeadline,servicesHeadline:settings.servicesHeadline,contactHeadline:settings.contactHeadline}
      })});
      const data = await response.json();
      if(!response.ok) throw new Error(data.error||"Generation failed.");
      setProject({files:data.files,zipBase64:data.zipBase64,title:data.title,preset:data.preset});
      setActivePage("index.html"); setActiveTab("edit");
    } catch (e) { setError(e instanceof Error?e.message:"Something went wrong."); }
    finally { setGenerating(false); }
  }

  function downloadProject() {
    if(!project?.zipBase64) return;
    const raw=atob(project.zipBase64);
    const bytes=Uint8Array.from(raw,char=>char.charCodeAt(0));
    const blob=new Blob([bytes],{type:"application/zip"});
    const url=URL.createObjectURL(blob);
    const anchor=document.createElement("a"); anchor.href=url; anchor.download="siteforge-project.zip"; anchor.click();
    URL.revokeObjectURL(url);
  }

  const activeHtml = project?.files[activePage] || "";
  return <main className="min-h-screen">
    <header className="sticky top-0 z-40 border-b border-white/[.08] bg-[#10110f]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1500px] items-center justify-between px-4 md:px-8">
        <a href="#" className="flex items-center gap-3"><div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#d6f36a] text-[#11140d]"><Aperture size={21}/></div><div><div className="display text-[17px] font-extrabold tracking-tight">SITE FORGE</div><div className="mono text-[8px] tracking-[.2em] text-[#737b6d]">CREATIVE ENGINEERING STUDIO</div></div></a>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-[10px] text-[#a5ad9d] sm:flex"><span className="h-1.5 w-1.5 rounded-full bg-[#d6f36a]"/> NO-KEY DESIGN ENGINE</div>
        <div className="flex items-center gap-2"><button onClick={downloadProject} disabled={!project} className="flex items-center gap-2 rounded-full bg-[#d6f36a] px-4 py-2.5 text-xs font-bold text-[#171a12] disabled:opacity-40"><Download size={14}/> Export project</button></div>
      </div>
    </header>

    <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-6 md:px-8 lg:grid-cols-[390px_minmax(0,1fr)]">
      <aside className="space-y-5">
        <section className="panel rounded-[26px] p-5 md:p-6">
          <div className="mono text-[9px] tracking-[.2em] text-[#d6f36a]">01 / CREATIVE BRIEF</div>
          <h1 className="display mt-3 text-3xl font-semibold leading-tight">Make your next website matter.</h1>
          <p className="mt-2 text-xs leading-6 text-[#8d9388]">Describe the business, audience and outcome. Site Forge creates a connected four-page website project.</p>
          <textarea value={brief} onChange={e=>setBrief(e.target.value)} placeholder="A premium architecture studio specialising in contemporary residential spaces. We need an editorial website that showcases projects and attracts qualified enquiries..." rows={7} className="mt-5 w-full resize-y rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-[#f2f3ed] outline-none placeholder:text-[#596054] focus:border-[#d6f36a]/50"/>
          <div className="mt-2 flex justify-between text-[10px] text-[#687064]"><span>Be specific about your offer and audience.</span><span>{brief.length}/12000</span></div>
          <div className="my-6 h-px bg-white/[.08]"/>
          <div className="flex items-center justify-between"><div><div className="text-sm font-semibold">Choose an art direction</div><div className="mt-1 text-[10px] text-[#81887c]">Select a visual starting point.</div></div><span className="mono text-[9px] text-[#697065]">02 / STYLE</span></div>
          <div className="mt-4 grid grid-cols-2 gap-2">{presets.map(p=><button key={p.id} onClick={()=>{setPreset(p.id);setEditor(e=>({...e,background:p.colors[0],ink:p.colors[1],accent:p.colors[2]}));}} className={`rounded-2xl border p-3 text-left transition ${preset===p.id?"border-[#d6f36a]/70 bg-[#d6f36a]/[.07]":"border-white/[.08] bg-white/[.015] hover:border-white/20"}`}><div className="mb-3 flex h-8 gap-1 overflow-hidden rounded-lg p-1" style={{background:p.colors[0]}}>{p.colors.map((c,i)=><span key={i} className="h-full flex-1 rounded-md" style={{background:c}}/>)}</div><div className="flex items-center justify-between"><span className="text-xs font-semibold">{p.name}</span>{preset===p.id&&<Check size={13} className="text-[#d6f36a]"/>}</div><div className="mono mt-1 text-[9px] text-[#777e72]">{p.note}</div></button>)}</div>
          <button disabled={generating} onClick={()=>forge(editor,preset,brief)} className="mt-6 flex w-full items-center justify-center gap-3 rounded-full bg-[#d6f36a] px-6 py-4 text-sm font-bold text-[#171a12] transition hover:bg-[#e4ff86] disabled:opacity-50">{generating?<><RefreshCw size={16} className="animate-spin"/> Building your project...</>:<>Forge my website <ArrowUpRight size={17}/></>}</button>
          {error&&<p className="mt-3 text-xs text-[#ff9c8e]">{error}</p>}
        </section>
        <section className="panel rounded-[26px] p-5">
          <div className="flex items-center gap-2 text-xs font-semibold"><Layers3 size={15} className="text-[#d6f36a]"/> Website architecture</div>
          <div className="mt-3 grid grid-cols-2 gap-2">{["Home","About","Services","Contact"].map((name,i)=><div key={name} className="rounded-xl border border-white/[.07] bg-white/[.02] p-3"><div className="mono text-[9px] text-[#d6f36a]">0{i+1}</div><div className="mt-1 text-xs">{name}</div></div>)}</div>
          <p className="mt-3 text-[10px] leading-5 text-[#737b70]">Four linked pages · Shared brand system · Responsive layouts · Standalone HTML export.</p>
        </section>
      </aside>

      <section className="min-w-0 space-y-5">
        <div className="panel overflow-hidden rounded-[26px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[.08] px-4 py-4 md:px-6">
            <div><div className="mono text-[9px] tracking-[.18em] text-[#d6f36a]">STUDIO / WORKSPACE</div><div className="mt-1 text-sm font-semibold">{project?project.title:"Your creative workspace"}</div></div>
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/20 p-1">
              {(["create","edit","structure"] as const).map(tab=><button key={tab} onClick={()=>setActiveTab(tab)} className={`rounded-full px-3 py-2 text-[10px] capitalize ${activeTab===tab?"bg-[#d6f36a] font-semibold text-[#171a12]":"text-[#92998d]"}`}>{tab==="create"?"Create":tab==="edit"?"Visual editor":"Structure"}</button>)}
            </div>
          </div>
          {!project&&<div className="relative flex min-h-[620px] flex-col items-center justify-center overflow-hidden p-8 text-center"><div className="grid-bg absolute inset-0 opacity-40"/><div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d6f36a]/[.07] blur-[100px]"/><div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-[#d6f36a]/20 bg-[#d6f36a]/[.07] text-[#d6f36a]"><WandSparkles size={28}/></div><div className="relative mt-6 mono text-[9px] tracking-[.2em] text-[#d6f36a]">READY WHEN YOU ARE</div><h2 className="display relative mt-3 max-w-xl text-4xl font-semibold tracking-tight md:text-5xl">A better website starts with a clear idea.</h2><p className="relative mt-4 max-w-md text-sm leading-7 text-[#858d80]">Your generated website will appear here. Preview every page, tune the visual identity and export the complete project.</p><div className="relative mt-9 grid w-full max-w-lg grid-cols-3 gap-3 text-left">{[["01","Brief-led"],["02","Editable"],["03","Exportable"]].map(([n,t])=><div key={n} className="rounded-xl border border-white/[.08] bg-white/[.025] p-3"><div className="mono text-[9px] text-[#d6f36a]">{n}</div><div className="mt-2 text-xs">{t}</div></div>)}</div></div>}
          {project&&activeTab==="edit"&&<div className="grid min-w-0 xl:grid-cols-[minmax(0,1fr)_300px]">
            <div className="min-w-0 bg-[#0c0d0b] p-3 md:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div className="flex gap-1">{pageNames.map(path=><button key={path} onClick={()=>setActivePage(path)} className={`rounded-full px-3 py-2 text-[10px] ${activePage===path?"bg-white/10 text-white":"text-[#81887c] hover:bg-white/5"}`}>{labels[path]}</button>)}</div><div className="flex gap-1 rounded-full border border-white/10 p-1"><button onClick={()=>setDevice("desktop")} className={`rounded-full p-2 ${device==="desktop"?"bg-white/10 text-[#d6f36a]":"text-[#81887c]"}`}><Monitor size={13}/></button><button onClick={()=>setDevice("mobile")} className={`rounded-full p-2 ${device==="mobile"?"bg-white/10 text-[#d6f36a]":"text-[#81887c]"}`}><Smartphone size={13}/></button></div></div>
              <div className="flex justify-center overflow-auto rounded-xl bg-[#252821] p-2 md:p-4"><iframe title={labels[activePage]+" preview"} srcDoc={activeHtml} sandbox="allow-scripts allow-forms" className="h-[760px] max-w-full rounded-lg border-0 bg-white shadow-2xl" style={{width:device==="mobile"?"390px":"100%",minWidth:device==="mobile"?"360px":"0"}}/></div>
            </div>
            <div className="border-t border-white/[.08] p-5 xl:border-l xl:border-t-0">
              <div className="flex items-center gap-2 text-sm font-semibold"><Palette size={15} className="text-[#d6f36a]"/> Design controls</div>
              <p className="mt-1 text-[10px] leading-5 text-[#7e8679]">Edit the content and brand colors, then apply changes to regenerate all pages.</p>
              <label className="mt-5 block text-[10px] text-[#aab0a4]">Website title</label><input value={editor.title} onChange={e=>updateEditor("title",e.target.value)} placeholder={project.title} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-xs outline-none focus:border-[#d6f36a]/50"/>
              <label className="mt-4 block text-[10px] text-[#aab0a4]">Hero description</label><textarea value={editor.description} onChange={e=>updateEditor("description",e.target.value)} placeholder={brief} rows={4} className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-xs leading-5 outline-none focus:border-[#d6f36a]/50"/>
              <div className="my-5 h-px bg-white/[.08]"/><div className="text-xs font-semibold">Page section headlines</div><p className="mt-1 text-[10px] leading-5 text-[#7e8679]">Tune the main heading on each page independently.</p>
              {([["homeHeadline","Home feature heading"],["aboutHeadline","About page heading"],["servicesHeadline","Services page heading"],["contactHeadline","Contact page heading"]] as const).map(([key,label])=><div key={key} className="mt-4"><label className="block text-[10px] text-[#aab0a4]">{label}</label><input value={editor[key]} onChange={e=>updateEditor(key,e.target.value)} maxLength={120} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-xs outline-none focus:border-[#d6f36a]/50"/></div>)}
              <label className="mt-4 block text-[10px] text-[#aab0a4]">Contact email</label><input value={editor.email} onChange={e=>updateEditor("email",e.target.value)} type="email" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3 py-3 text-xs outline-none focus:border-[#d6f36a]/50"/>
              <div className="my-5 h-px bg-white/[.08]"/><div className="text-xs font-semibold">Brand palette</div>
              {([["background","Background"],["ink","Text"],["accent","Accent"]] as const).map(([key,label])=><div key={key} className="mt-4 flex items-center justify-between gap-3"><label className="text-[10px] text-[#aab0a4]">{label}</label><div className="flex items-center gap-2"><span className="mono text-[9px] text-[#7c8478]">{editor[key].toUpperCase()}</span><input aria-label={label+" color"} type="color" value={editor[key]} onChange={e=>updateEditor(key,e.target.value)} className="h-8 w-10 cursor-pointer rounded border-0 bg-transparent"/></div></div>)}
              <button disabled={generating} onClick={()=>forge(editor,preset,brief)} className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#d6f36a] px-4 py-3 text-xs font-bold text-[#171a12] disabled:opacity-50">{generating?<RefreshCw size={14} className="animate-spin"/>:<RefreshCw size={14}/>} Apply changes</button>
              <button onClick={downloadProject} className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-white/10 px-4 py-3 text-xs text-white hover:bg-white/5"><Download size={14}/> Download ZIP</button>
            </div>
          </div>}
          {project&&activeTab==="structure"&&<div className="p-5 md:p-7"><div className="grid gap-3 sm:grid-cols-2">{pageNames.map((path,i)=><button key={path} onClick={()=>{setActivePage(path);setActiveTab("edit");}} className="rounded-2xl border border-white/10 bg-white/[.02] p-5 text-left transition hover:border-[#d6f36a]/40"><div className="mono text-[9px] text-[#d6f36a]">PAGE 0{i+1}</div><div className="mt-2 text-lg font-semibold">{labels[path]}</div><div className="mt-1 text-[10px] text-[#7e8679]">{path}</div><div className="mt-4 flex items-center gap-2 text-[10px] text-[#aab0a4]"><Eye size={12}/> Open in visual editor <ArrowUpRight size={12}/></div></button>)}</div><div className="mt-6 rounded-2xl border border-white/[.08] p-5"><div className="text-xs font-semibold">Included sections</div><div className="mt-3 grid gap-2 sm:grid-cols-2">{sections.map(s=><div key={s.number} className="flex gap-3 text-[10px]"><span className="mono text-[#d6f36a]">{s.number}</span><span className="text-[#a4ab9e]">{s.name}</span></div>)}</div></div></div>}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 text-[10px] text-[#697165]"><span>Responsive output · Standalone HTML · No API key required</span><span className="mono">SITE FORGE / 2026</span></div>
      </section>
    </div>
  </main>;
}
