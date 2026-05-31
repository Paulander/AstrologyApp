import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import type { MatchRecord } from "@/lib/types";

export async function generatePdfReport(match: MatchRecord): Promise<Uint8Array> {
  const pdf = await PDFDocument.create();
  const regular = await pdf.embedFont(StandardFonts.Helvetica);
  const bold = await pdf.embedFont(StandardFonts.HelveticaBold);
  const names = `${name(match.personA)} + ${name(match.personB)}`;

  addPage(pdf, bold, regular, "Sacred Mirror Synastry Report", [
    names,
    `${match.result.score}% Cosmic Alignment`,
    match.result.verdict,
    `Precision mode: ${match.result.precisionMode === "high" ? "High precision synastry" : "Fallback social/name calibration"}`
  ]);

  addPage(pdf, bold, regular, "Moon Phase Soulmate Signal", [
    `${name(match.personA)}: ${match.result.moonA.name}, ${match.result.moonA.illumination}% illuminated`,
    `${name(match.personB)}: ${match.result.moonB.name}, ${match.result.moonB.illumination}% illuminated`,
    "The merged moon visual compares emotional timing, instinctive pull, and the way each person seeks reassurance.",
    match.result.precisionMode === "fallback" ? match.result.fallbackWarning || "" : "Both birth dates were present, so the moon signal uses date-based approximation."
  ]);

  addPage(pdf, bold, regular, "Synastry Table", match.result.synastryRows.map((row) => `${row.label}: ${row.matchIndicator} | ${row.calculatedAspect} | ${row.orbDeviation} | ${row.relationshipDynamics}`));
  addPage(pdf, bold, regular, "Romance and Passion", [
    "Venus-Mars and House 5/7 overlays describe attraction, play, flirtation, and aesthetic rhythm.",
    match.result.synastryRows.find((row) => row.label.includes("Venus"))?.relationshipDynamics || "",
    match.result.strongestLines[0] || ""
  ]);
  addPage(pdf, bold, regular, "Communication and Long-Term Pattern", [
    "Mercury and Moon indicators describe how quickly the pair can repair misunderstandings after intensity rises.",
    match.result.synastryRows.find((row) => row.label.includes("Mercury"))?.relationshipDynamics || "",
    "Long-term compatibility improves when the pair treats contrast as information instead of a verdict."
  ]);
  addPage(pdf, bold, regular, "Entertainment Disclaimer", [
    "This application is provided exclusively for entertainment, personal validation, and social novelty purposes.",
    "Astrological synastry is not a science and does not constitute professional psychological, relationship, legal, medical, or financial advice.",
    "The operators assume no liability for relationship outcomes, personal decisions, or actions taken based on compatibility metrics."
  ]);

  return pdf.save();
}

function addPage(pdf: PDFDocument, bold: any, regular: any, title: string, lines: string[]) {
  const page = pdf.addPage([612, 792]);
  const { height } = page.getSize();
  page.drawRectangle({ x: 0, y: 0, width: 612, height: 792, color: rgb(0.03, 0.03, 0.03) });
  page.drawText(title, { x: 54, y: height - 86, size: 24, font: bold, color: rgb(0.91, 0.77, 0.45) });
  let y = height - 138;
  for (const line of lines.filter(Boolean)) {
    const wrapped = wrap(line, 84);
    for (const segment of wrapped) {
      page.drawText(segment, { x: 54, y, size: 12, font: regular, color: rgb(0.96, 0.93, 0.87) });
      y -= 22;
    }
    y -= 8;
  }
}

function wrap(value: string, max: number): string[] {
  const words = value.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const next = `${line} ${word}`.trim();
    if (next.length > max && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function name(person: { displayName?: string; nameOrHandle: string; socialHandle?: string }) {
  return person.displayName || person.socialHandle || person.nameOrHandle;
}
