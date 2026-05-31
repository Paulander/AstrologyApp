import { NextResponse } from "next/server";
import { getMatch } from "@/lib/storage";
import { normalizeTheme, renderShareCardSvg } from "@/lib/share-card";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });
  const url = new URL(request.url);
  const theme = normalizeTheme(url.searchParams.get("theme"), match);
  const svg = renderShareCardSvg(match, theme, {
    artScenario: url.searchParams.get("art"),
    variant: url.searchParams.get("variant")
  });
  const headers = new Headers({
    "content-type": "image/svg+xml; charset=utf-8",
    "cache-control": "no-store"
  });
  if (url.searchParams.get("download") === "1") {
    headers.set("content-disposition", `attachment; filename="astrology-match-${id}.svg"`);
  }

  return new NextResponse(svg, { headers });
}
