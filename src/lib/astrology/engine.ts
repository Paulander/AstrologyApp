import { hashString, seededInt, seededNumber } from "@/lib/hash";
import type { CompatibilityResult, PersonInput, PrecisionMode, SynastryRow } from "@/lib/types";

const fallbackWarning =
  "Calibration Warning: Without exact birth data, precision is reduced. This result uses fallback social/name numerology and moon-phase approximations for entertainment.";

const signs = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];

const rows = [
  "Sun-Moon Synergy",
  "Venus-Mars Passion",
  "Moon-Moon Resonance",
  "Mercury-Mercury Alignment",
  "House 5/7 Overlay",
  "Lunar Node Destiny"
];

const dynamics = [
  "Immediate recognition with gentle emotional pacing.",
  "Magnetic charge, high spark, and occasional dramatic weather.",
  "Steady private comfort that deepens through repetition.",
  "Fast mental mirroring with room for sharper honesty.",
  "Creative play, flirtation, and visible couple energy.",
  "A fated-feeling storyline with lessons around timing."
];

const aspects = [
  { name: "Conjunction", angle: 0, weight: 0.95 },
  { name: "Sextile", angle: 60, weight: 0.78 },
  { name: "Square", angle: 90, weight: 0.42 },
  { name: "Trine", angle: 120, weight: 0.92 },
  { name: "Opposition", angle: 180, weight: 0.64 }
];

const moonNames = [
  "New Moon",
  "Waxing Crescent",
  "First Quarter",
  "Waxing Gibbous",
  "Full Moon",
  "Waning Gibbous",
  "Last Quarter",
  "Waning Crescent"
];

export function calculateCompatibility(personA: PersonInput, personB: PersonInput): CompatibilityResult {
  const seed = stableSeed(personA, personB);
  const precisionMode: PrecisionMode = personA.birthDate && personB.birthDate ? "high" : "fallback";
  const sunSignA = zodiacSign(personA.birthDate, personA.nameOrHandle);
  const sunSignB = zodiacSign(personB.birthDate, personB.nameOrHandle);
  const moonA = moonPhaseFor(personA.birthDate, personA.nameOrHandle);
  const moonB = moonPhaseFor(personB.birthDate, personB.nameOrHandle);
  const synastryRows = buildRows(seed, personA, personB, precisionMode);
  const rowScore = synastryRows.reduce((sum, row) => sum + row.score, 0) / synastryRows.length;
  const moonHarmony = 100 - Math.abs(moonA.index - moonB.index) * 8;
  const signHarmony = Math.max(35, 100 - Math.abs(signs.indexOf(sunSignA) - signs.indexOf(sunSignB)) * 5);
  const precisionLift = precisionMode === "high" ? 3 : -4;
  const score = clamp(Math.round(rowScore * 0.72 + moonHarmony * 0.16 + signHarmony * 0.12 + precisionLift), 18, 98);
  const strongestLines = [...synastryRows]
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((row) => `${row.label}: ${row.calculatedAspect} within ${row.orbDeviation}`);

  return {
    score,
    verdict: verdictFor(score, precisionMode),
    precisionMode,
    fallbackWarning: precisionMode === "fallback" ? fallbackWarning : undefined,
    strongestLines,
    moonA,
    moonB,
    sunSignA,
    sunSignB,
    synastryRows,
    generatedAt: new Date(0).toISOString()
  };
}

export function stableSeed(personA: PersonInput, personB: PersonInput): string {
  return [personA, personB]
    .map((person) =>
      [
        person.nameOrHandle,
        person.birthDate,
        person.birthTime,
        person.birthLocation,
        person.displayName,
        person.socialHandle,
        person.bio
      ]
        .filter(Boolean)
        .join("|")
        .trim()
        .toLowerCase()
    )
    .join("::");
}

export function zodiacSign(birthDate: string | undefined, fallback: string): string {
  if (!birthDate) return signs[hashString(fallback) % signs.length];
  const date = new Date(`${birthDate}T12:00:00Z`);
  if (Number.isNaN(date.getTime())) return signs[hashString(fallback) % signs.length];
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const cutoffs = [20, 19, 21, 20, 21, 21, 23, 23, 22, 22, 20, 19];
  const index = day < cutoffs[month - 1] ? (month + 10) % 12 : (month + 11) % 12;
  return signs[index];
}

export function moonPhaseFor(birthDate: string | undefined, fallback: string) {
  const lunarCycle = 29.530588853;
  const baseNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  let age: number;

  if (birthDate) {
    const date = new Date(`${birthDate}T12:00:00Z`);
    if (!Number.isNaN(date.getTime())) {
      const days = (date.getTime() - baseNewMoon) / 86400000;
      age = ((days % lunarCycle) + lunarCycle) % lunarCycle;
    } else {
      age = seededNumber(fallback, 0, lunarCycle);
    }
  } else {
    age = seededNumber(fallback, 0, lunarCycle);
  }

  const index = Math.round((age / lunarCycle) * 8) % 8;
  const illumination = Math.round((1 - Math.cos((age / lunarCycle) * Math.PI * 2)) * 50);
  return {
    name: moonNames[index],
    index,
    illumination,
    age: Number(age.toFixed(2))
  };
}

function buildRows(seed: string, personA: PersonInput, personB: PersonInput, precisionMode: PrecisionMode): SynastryRow[] {
  return rows.map((label, index) => {
    const longitudeA = longitudeFor(`${seed}:${label}:a`, personA.birthDate, index);
    const longitudeB = longitudeFor(`${seed}:${label}:b`, personB.birthDate, index + 3);
    const distance = angularDistance(longitudeA, longitudeB);
    const aspect = nearestAspect(distance);
    const orb = Math.abs(distance - aspect.angle);
    const exactness = Math.max(0, 1 - orb / 10);
    const jitter = seededNumber(`${seed}:${label}:jitter`, -6, 6);
    const base = 44 + aspect.weight * 43 + exactness * 16 + jitter + (precisionMode === "high" ? 2 : -2);
    const score = clamp(Math.round(base), 20, 99);

    return {
      label,
      matchIndicator: indicatorFor(score),
      chart1Coordinate: coordinate(longitudeA),
      chart2Coordinate: coordinate(longitudeB),
      calculatedAspect: aspect.name,
      orbDeviation: `${orb.toFixed(1)} deg`,
      compatibilityWeight: `${Math.round((score / 100) * seededInt(`${seed}:${label}:weight`, 72, 98))}%`,
      relationshipDynamics: dynamics[index],
      score
    };
  });
}

function longitudeFor(seed: string, birthDate: string | undefined, offset: number): number {
  const dateInfluence = birthDate ? dayOfYear(birthDate) * 0.986 : seededNumber(seed, 0, 360);
  return (dateInfluence + seededNumber(`${seed}:long`, 0, 360) + offset * 27.5) % 360;
}

function coordinate(longitude: number): string {
  const signIndex = Math.floor(longitude / 30);
  const degree = Math.floor(longitude % 30);
  const minutes = Math.floor((longitude % 1) * 60);
  return `${degree} deg ${minutes.toString().padStart(2, "0")} ${signs[signIndex]}`;
}

function nearestAspect(distance: number) {
  return aspects.reduce((best, aspect) => {
    const current = Math.abs(distance - aspect.angle);
    const previous = Math.abs(distance - best.angle);
    return current < previous ? aspect : best;
  }, aspects[0]);
}

function angularDistance(a: number, b: number): number {
  const diff = Math.abs(a - b) % 360;
  return diff > 180 ? 360 - diff : diff;
}

function dayOfYear(birthDate: string): number {
  const date = new Date(`${birthDate}T12:00:00Z`);
  const start = Date.UTC(date.getUTCFullYear(), 0, 0);
  return Math.floor((date.getTime() - start) / 86400000);
}

function verdictFor(score: number, precisionMode: PrecisionMode): string {
  if (score >= 88) return "Rare magnetic alignment with high emotional recall.";
  if (score >= 76) return "Strong chemistry with enough contrast to stay interesting.";
  if (score >= 62) return "Promising resonance, best when communication stays explicit.";
  if (precisionMode === "fallback") return "Intriguing signal, but exact birth data would sharpen the reading.";
  return "Noticeable contrast that can become useful with patience and clarity.";
}

function indicatorFor(score: number): string {
  if (score >= 88) return "Exceptional";
  if (score >= 76) return "Strong";
  if (score >= 62) return "Promising";
  if (score >= 48) return "Mixed";
  return "Tense";
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}
