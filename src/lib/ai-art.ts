import { hashString, seededInt, seededNumber } from "@/lib/hash";
import type { MatchRecord } from "@/lib/types";

export const AI_ART_SCENARIOS = [
  {
    id: "lunar-noir",
    label: "Lunar Noir",
    description: "Black-gold editorial moon drama for crush and ex checks.",
    prompt: "A premium 9:16 astrology compatibility poster for {names}, cinematic black and antique gold, two realistic moon phases merging above a precise synastry chart, quiet luxury, high contrast, editorial noir lighting, no faces, no childish horoscope symbols, no readable text."
  },
  {
    id: "cosmic-receipts",
    label: "Cosmic Receipts",
    description: "A social-native result card that feels like evidence from the universe.",
    prompt: "A viral social story background for an astrology match result between {names}, celestial receipt aesthetic, luminous chart lines, annotated constellations without legible words, proof-board composition, deep black, brass, teal highlights, sleek app screenshot energy, no people, no text."
  },
  {
    id: "twin-moon-oracle",
    label: "Twin Moon Oracle",
    description: "Romantic twin moons with a soft mystical pull.",
    prompt: "Two moon phases for {names} drifting toward each other in a dark oracle chamber, romantic but clinical, glass astrology instruments, silver dust, subtle rose light, elegant occult poster, 9:16 composition with clear center space for a compatibility score, no text, no faces."
  },
  {
    id: "velvet-observatory",
    label: "Velvet Observatory",
    description: "A premium old-world observatory with modern social polish.",
    prompt: "A velvet-lined celestial observatory at midnight for an astrology compatibility reading, brass telescope, lunar projection, precise star map, dramatic shadows, expensive editorial photography style, dark wine, black, gold, teal, vertical 9:16, no humans, no readable text."
  },
  {
    id: "synastry-lab",
    label: "Synastry Lab",
    description: "Mystical but clinical, with diagnostics and orbital overlays.",
    prompt: "A futuristic synastry diagnostics lab visualizing {score}% compatibility for {names}, transparent astrological charts, moon phase holograms, precise orbital grid, clinical dark interface, teal and warm gold highlights, high contrast, social story background, no text, no faces."
  },
  {
    id: "eclipse-afterparty",
    label: "Eclipse Afterparty",
    description: "Dramatic nightlife energy for situationships and group chats.",
    prompt: "A glamorous eclipse afterparty atmosphere for a cosmic compatibility card, black sky, mirrored dancefloor, crescent reflections, pink plasma and gold rim light, mysterious romantic tension, TikTok story poster style, center area reserved for score overlay, no people, no readable text."
  },
  {
    id: "astral-minimal",
    label: "Astral Minimal",
    description: "Clean premium minimalism for tasteful shares.",
    prompt: "A minimalist luxury astrology poster for {names}, off-black background, sparse lunar geometry, thin brass synastry lines, one teal accent, lots of negative space, premium magazine layout, 9:16 story format, no symbols that look childish, no text, no faces."
  },
  {
    id: "mythic-gold-chart",
    label: "Mythic Gold Chart",
    description: "The most ornate premium card option.",
    prompt: "A mythic golden astrological chart opening like a sacred mirror for {names}, ornate but modern, layered moon phases, engraved orbital rings, black marble, luminous gold, subtle turquoise sparks, high-end tarot-meets-data-visualization aesthetic, 9:16, no text, no people."
  }
] as const;

export type ArtScenarioId = (typeof AI_ART_SCENARIOS)[number]["id"];

const scenarioIds = AI_ART_SCENARIOS.map((scenario) => scenario.id) as ArtScenarioId[];

export function normalizeArtScenario(value: string | null | undefined): ArtScenarioId {
  return scenarioIds.includes(value as ArtScenarioId) ? (value as ArtScenarioId) : "lunar-noir";
}

export function getArtScenario(id: string | null | undefined) {
  const normalized = normalizeArtScenario(id);
  return AI_ART_SCENARIOS.find((scenario) => scenario.id === normalized) || AI_ART_SCENARIOS[0];
}

export function buildAiArtPrompt(match: MatchRecord, scenarioId: string | null | undefined, variant = "default"): string {
  const scenario = getArtScenario(scenarioId);
  const names = `${displayName(match.personA)} and ${displayName(match.personB)}`;
  const strongest = match.result.strongestLines.slice(0, 2).join("; ");
  const prompt = scenario.prompt
    .replaceAll("{names}", names)
    .replaceAll("{score}", String(match.result.score));

  return `${prompt} Include visual cues for ${match.result.moonA.name} and ${match.result.moonB.name}. Mood seed: ${hashString(`${match.id}:${scenario.id}:${variant}`).toString(36)}. Strongest synastry cues: ${strongest}. Final image should be background art only, with safe empty space for app-rendered names, score, and table highlights.`;
}

export function renderAiArtBackgroundSvg(match: MatchRecord, scenarioId: string | null | undefined, variant = "default"): string {
  const scenario = getArtScenario(scenarioId);
  const seed = `${match.id}:${scenario.id}:${variant}`;
  const palette = paletteFor(scenario.id);
  const stars = Array.from({ length: 34 }, (_, index) => {
    const x = seededInt(`${seed}:star-x:${index}`, 42, 1038);
    const y = seededInt(`${seed}:star-y:${index}`, 52, 1840);
    const r = seededNumber(`${seed}:star-r:${index}`, 1.2, 3.8).toFixed(1);
    const opacity = seededNumber(`${seed}:star-o:${index}`, 0.24, 0.82).toFixed(2);
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="${palette.spark}" opacity="${opacity}"/>`;
  }).join("");
  const rings = Array.from({ length: 5 }, (_, index) => {
    const cx = seededInt(`${seed}:ring-x:${index}`, 260, 820);
    const cy = seededInt(`${seed}:ring-y:${index}`, 280, 1320);
    const r = seededInt(`${seed}:ring-r:${index}`, 140, 410);
    const rotate = seededInt(`${seed}:ring-rot:${index}`, -22, 22);
    return `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${Math.round(r * 0.44)}" transform="rotate(${rotate} ${cx} ${cy})" fill="none" stroke="${palette.line}" stroke-width="2" opacity="0.22"/>`;
  }).join("");

  return `
  <defs>
    <linearGradient id="aiBg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="${palette.base}"/>
      <stop offset="50%" stop-color="${palette.mid}"/>
      <stop offset="100%" stop-color="${palette.accent}"/>
    </linearGradient>
    <radialGradient id="aiGlowA" cx="32%" cy="26%" r="52%">
      <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.74"/>
      <stop offset="100%" stop-color="${palette.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="aiGlowB" cx="76%" cy="72%" r="58%">
      <stop offset="0%" stop-color="${palette.spark}" stop-opacity="0.42"/>
      <stop offset="100%" stop-color="${palette.spark}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1080" height="1920" fill="url(#aiBg)"/>
  <rect width="1080" height="1920" fill="url(#aiGlowA)"/>
  <rect width="1080" height="1920" fill="url(#aiGlowB)"/>
  <g opacity="0.95">${stars}</g>
  <g>${rings}</g>
  ${scenarioOverlay(scenario.id, palette, seed)}
  <rect width="1080" height="1920" fill="#000000" opacity="0.18"/>`;
}

function scenarioOverlay(id: ArtScenarioId, palette: ReturnType<typeof paletteFor>, seed: string): string {
  const moonX = seededInt(`${seed}:moon-x`, 430, 650);
  const moonY = seededInt(`${seed}:moon-y`, 560, 760);
  const chartY = seededInt(`${seed}:chart-y`, 960, 1180);
  const common = `<circle cx="${moonX}" cy="${moonY}" r="220" fill="none" stroke="${palette.spark}" stroke-width="2" opacity="0.46"/>`;

  switch (id) {
    case "cosmic-receipts":
      return `${common}<path d="M170 ${chartY} H910 M220 ${chartY + 88} H860 M270 ${chartY + 176} H810" stroke="${palette.line}" stroke-width="3" opacity="0.36"/><path d="M250 420 L820 1260" stroke="${palette.spark}" stroke-width="2" opacity="0.24"/>`;
    case "velvet-observatory":
      return `${common}<path d="M120 1380 C340 1180 730 1180 960 1380" fill="none" stroke="${palette.line}" stroke-width="8" opacity="0.28"/><path d="M510 810 L820 500" stroke="${palette.spark}" stroke-width="10" opacity="0.18"/>`;
    case "synastry-lab":
      return `${common}<g stroke="${palette.spark}" opacity="0.24"><path d="M120 360 H960 M120 560 H960 M120 760 H960 M120 960 H960"/><path d="M260 250 V1430 M540 250 V1430 M820 250 V1430"/></g>`;
    case "eclipse-afterparty":
      return `${common}<path d="M90 1460 C330 1380 740 1380 990 1460 L990 1920 L90 1920 Z" fill="${palette.glow}" opacity="0.22"/><circle cx="540" cy="620" r="152" fill="${palette.base}" opacity="0.78"/>`;
    case "astral-minimal":
      return `<path d="M180 460 H900 M180 1260 H900" stroke="${palette.line}" stroke-width="2" opacity="0.5"/>${common}<circle cx="540" cy="1020" r="310" fill="none" stroke="${palette.spark}" opacity="0.2"/>`;
    case "mythic-gold-chart":
      return `${common}<g fill="none" stroke="${palette.line}" opacity="0.38"><circle cx="540" cy="1050" r="330"/><circle cx="540" cy="1050" r="250"/><circle cx="540" cy="1050" r="170"/><path d="M540 720 V1380 M210 1050 H870 M306 816 L774 1284 M774 816 L306 1284"/></g>`;
    case "twin-moon-oracle":
      return `${common}<circle cx="410" cy="700" r="138" fill="${palette.spark}" opacity="0.34"/><circle cx="670" cy="700" r="138" fill="${palette.line}" opacity="0.32"/><path d="M300 1220 C430 1320 650 1320 780 1220" stroke="${palette.spark}" stroke-width="4" fill="none" opacity="0.34"/>`;
    default:
      return `${common}<path d="M140 430 C330 290 760 300 940 450" stroke="${palette.line}" stroke-width="4" fill="none" opacity="0.3"/><path d="M180 1510 C360 1640 710 1640 900 1490" stroke="${palette.spark}" stroke-width="4" fill="none" opacity="0.28"/>`;
  }
}

function paletteFor(id: ArtScenarioId) {
  const palettes: Record<ArtScenarioId, { base: string; mid: string; accent: string; glow: string; spark: string; line: string }> = {
    "lunar-noir": { base: "#030303", mid: "#17110b", accent: "#5b421d", glow: "#d6b66f", spark: "#f7f2e8", line: "#d6b66f" },
    "cosmic-receipts": { base: "#050607", mid: "#101b1b", accent: "#1f0d18", glow: "#39d0c0", spark: "#d6b66f", line: "#f7f2e8" },
    "twin-moon-oracle": { base: "#070607", mid: "#221520", accent: "#433047", glow: "#e45a9b", spark: "#f7f2e8", line: "#39d0c0" },
    "velvet-observatory": { base: "#050303", mid: "#1e0710", accent: "#44210d", glow: "#d6b66f", spark: "#39d0c0", line: "#f7f2e8" },
    "synastry-lab": { base: "#020505", mid: "#071919", accent: "#1f2c2a", glow: "#39d0c0", spark: "#d6b66f", line: "#f7f2e8" },
    "eclipse-afterparty": { base: "#050205", mid: "#250719", accent: "#5e1742", glow: "#e45a9b", spark: "#d6b66f", line: "#39d0c0" },
    "astral-minimal": { base: "#080807", mid: "#11100d", accent: "#29251a", glow: "#d6b66f", spark: "#39d0c0", line: "#f7f2e8" },
    "mythic-gold-chart": { base: "#050403", mid: "#1a1208", accent: "#6b4a16", glow: "#d6b66f", spark: "#39d0c0", line: "#f7f2e8" }
  };
  return palettes[id];
}

function displayName(person: { displayName?: string; nameOrHandle: string; socialHandle?: string }) {
  return person.displayName || person.socialHandle || person.nameOrHandle;
}
