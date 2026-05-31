import { hashString } from "@/lib/hash";
import type { ThemeId } from "@/lib/types";

export type BackgroundAdapter = {
  generateBackground(seed: string, dominantElements?: string[]): string;
};

const palettes: Record<ThemeId, string[]> = {
  default: ["#070707", "#2f2330", "#d6b66f", "#39d0c0"],
  "midnight-gold": ["#050505", "#17120a", "#f0c46b", "#9bd7ca"],
  "celestial-noir": ["#030303", "#181818", "#e45a9b", "#d6b66f"],
  "astral-minimalist": ["#f7f2e8", "#111111", "#39d0c0", "#f07045"]
};

export function themePalette(theme: ThemeId): string[] {
  return palettes[theme] || palettes.default;
}

export const localSvgBackgroundAdapter: BackgroundAdapter = {
  generateBackground(seed, dominantElements = ["moon", "stars"]) {
    const hash = hashString(`${seed}:${dominantElements.join(",")}`);
    const theme = (["default", "midnight-gold", "celestial-noir", "astral-minimalist"] as ThemeId[])[hash % 4];
    const [a, b, c, d] = themePalette(theme);
    return `linear-gradient(155deg, ${a} 0%, ${b} 52%, ${c} 100%), radial-gradient(circle at 70% 16%, ${d}55, transparent 28%)`;
  }
};

export const externalImageAdapterStub: BackgroundAdapter = {
  generateBackground(seed) {
    return localSvgBackgroundAdapter.generateBackground(seed, ["external-stub"]);
  }
};
