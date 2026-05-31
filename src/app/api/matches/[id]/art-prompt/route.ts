import { NextResponse } from "next/server";
import { buildAiArtPrompt, getArtScenario } from "@/lib/ai-art";
import { getMatch } from "@/lib/storage";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });

  const url = new URL(request.url);
  const scenario = getArtScenario(url.searchParams.get("art"));
  const variant = url.searchParams.get("variant") || "default";

  return NextResponse.json({
    scenario,
    variant,
    providerMode: process.env.OPENAI_API_KEY || process.env.GEMINI_API_KEY ? "external-ready" : "local-demo",
    prompt: buildAiArtPrompt(match, scenario.id, variant)
  });
}
