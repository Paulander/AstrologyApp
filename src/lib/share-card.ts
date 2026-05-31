import type { MatchRecord, ThemeId } from "@/lib/types";
import { themePalette } from "@/lib/backgrounds";
import { renderAiArtBackgroundSvg } from "@/lib/ai-art";

const premiumThemes: ThemeId[] = ["midnight-gold", "celestial-noir", "astral-minimalist"];

export function canUseTheme(match: MatchRecord, theme: ThemeId): boolean {
  return theme === "default" || match.purchases.customization;
}

export function normalizeTheme(theme: string | null | undefined, match: MatchRecord): ThemeId {
  const wanted = (theme || "default") as ThemeId;
  if (wanted === "default") return "default";
  if (premiumThemes.includes(wanted) && canUseTheme(match, wanted)) return wanted;
  return "default";
}

export function renderShareCardSvg(
  match: MatchRecord,
  requestedTheme: ThemeId = "default",
  options: { artScenario?: string | null; variant?: string | null } = {}
): string {
  const theme = normalizeTheme(requestedTheme, match);
  const [base, panel, accent, secondary] = themePalette(theme);
  const watermarked = !match.purchases.customization;
  const a = displayName(match.personA);
  const b = displayName(match.personB);
  const cta = process.env.NEXT_PUBLIC_SHARE_CTA || "cosmicmatch.app";
  const lines = match.result.strongestLines.slice(0, 3);
  const artBackground = options.artScenario
    ? renderAiArtBackgroundSvg(match, options.artScenario, options.variant || "default")
    : `<rect width="1080" height="1920" fill="url(#bg)"/>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920" role="img" aria-label="Astrology compatibility share card">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${base}"/>
      <stop offset="58%" stop-color="${panel}"/>
      <stop offset="100%" stop-color="${accent}"/>
    </linearGradient>
    <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="${secondary}" stop-opacity="0.72"/>
      <stop offset="100%" stop-color="${secondary}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  ${artBackground}
  <g opacity="0.22" fill="none" stroke="${secondary}" stroke-width="2">
    <circle cx="540" cy="624" r="350"/>
    <circle cx="540" cy="624" r="230"/>
    <path d="M120 420 C330 290 760 300 960 450"/>
    <path d="M160 1540 C360 1660 710 1660 930 1510"/>
  </g>
  <text x="540" y="162" text-anchor="middle" fill="#f7f2e8" font-size="44" font-family="Inter, Arial, sans-serif" letter-spacing="4">ASTROLOGY MATCH</text>
  <text x="540" y="294" text-anchor="middle" fill="#f7f2e8" font-size="78" font-weight="700" font-family="Inter, Arial, sans-serif">${escapeXml(a)}</text>
  <text x="540" y="382" text-anchor="middle" fill="${secondary}" font-size="42" font-family="Inter, Arial, sans-serif">with</text>
  <text x="540" y="482" text-anchor="middle" fill="#f7f2e8" font-size="78" font-weight="700" font-family="Inter, Arial, sans-serif">${escapeXml(b)}</text>
  ${moonMerge(540, 704, match.result.moonA.index, match.result.moonB.index, accent, secondary)}
  <text x="540" y="980" text-anchor="middle" fill="#f7f2e8" font-size="176" font-weight="800" font-family="Inter, Arial, sans-serif">${match.result.score}%</text>
  <text x="540" y="1054" text-anchor="middle" fill="${secondary}" font-size="52" font-family="Inter, Arial, sans-serif">Cosmic Alignment</text>
  <foreignObject x="118" y="1144" width="844" height="320">
    <div xmlns="http://www.w3.org/1999/xhtml" style="font-family: Inter, Arial, sans-serif; color: #f7f2e8; font-size: 36px; line-height: 1.35;">
      ${lines.map((line) => `<div style="margin-bottom: 28px; border-top: 1px solid ${secondary}; padding-top: 20px;">${escapeXml(line)}</div>`).join("")}
    </div>
  </foreignObject>
  <text x="540" y="1702" text-anchor="middle" fill="#f7f2e8" font-size="42" font-family="Inter, Arial, sans-serif">${escapeXml(cta)}</text>
  ${watermarked ? `<text x="540" y="1810" text-anchor="middle" fill="#f7f2e8" opacity="0.62" font-size="38" font-family="Inter, Arial, sans-serif">FREE PREVIEW - WATERMARKED</text>` : ""}
</svg>`;
}

function moonMerge(cx: number, cy: number, phaseA: number, phaseB: number, accent: string, secondary: string): string {
  const offsetA = (phaseA - 3.5) * 8;
  const offsetB = (phaseB - 3.5) * -8;
  return `
  <circle cx="${cx}" cy="${cy}" r="230" fill="url(#moonGlow)"/>
  <circle cx="${cx - 76}" cy="${cy}" r="132" fill="#f7f2e8"/>
  <circle cx="${cx - 76 + offsetA}" cy="${cy}" r="132" fill="${accent}" opacity="0.78"/>
  <circle cx="${cx + 76}" cy="${cy}" r="132" fill="#f7f2e8"/>
  <circle cx="${cx + 76 + offsetB}" cy="${cy}" r="132" fill="${secondary}" opacity="0.72"/>
  <circle cx="${cx}" cy="${cy}" r="144" fill="none" stroke="#f7f2e8" stroke-width="2" opacity="0.62"/>`;
}

function displayName(person: { displayName?: string; nameOrHandle: string; socialHandle?: string }) {
  return person.displayName || person.socialHandle || person.nameOrHandle;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
