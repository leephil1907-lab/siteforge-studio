import { NextResponse } from "next/server";
import { z } from "zod";
import JSZip from "jszip";
import { generateProject } from "@/lib/site-generator";

export const runtime = "nodejs";

const schema = z.object({
  brief: z.string().trim().min(20).max(12000),
  preset: z.enum(["corporate", "luxury", "web3", "real-estate", "fashion"]),
  editor: z.object({ title:z.string().max(64).optional(), description:z.string().max(1200).optional(), email:z.string().email().max(180).optional(), background:z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(), accent:z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(), ink:z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(), homeHeadline:z.string().max(120).optional(), aboutHeadline:z.string().max(120).optional(), servicesHeadline:z.string().max(120).optional(), contactHeadline:z.string().max(120).optional() }).optional(),
});

export async function POST(request: Request) {
  try {
    const parsed = schema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json({ error: "Add a brief of at least 20 characters and choose an art direction." }, { status: 400 });
    }
    const project = generateProject(parsed.data.brief, parsed.data.preset, parsed.data.editor);
    const zip = new JSZip();
    Object.entries(project.files).forEach(([path, content]) => zip.file(path, content));
    const zipBase64 = await zip.generateAsync({ type: "base64", compression: "DEFLATE" });
    return NextResponse.json({
      ...project,
      zipBase64,
      engine: "Site Forge Design Engine",
      mode: "No-key multi-page generation",
      pages: ["Home", "About", "Services", "Contact"],
    });
  } catch (error) {
    console.error("Site Forge generation error", error);
    return NextResponse.json({ error: "The website could not be generated. Please try again." }, { status: 500 });
  }
}
