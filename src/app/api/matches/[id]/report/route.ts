import { NextResponse } from "next/server";
import { generatePdfReport } from "@/lib/report";
import { getMatch } from "@/lib/storage";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });
  if (!match.purchases.report) {
    return NextResponse.json({ error: "Report purchase or demo unlock is required." }, { status: 402 });
  }

  const pdf = await generatePdfReport(match);
  return new NextResponse(pdf, {
    headers: {
      "content-type": "application/pdf",
      "content-disposition": `attachment; filename="sacred-mirror-${id}.pdf"`,
      "cache-control": "no-store"
    }
  });
}
