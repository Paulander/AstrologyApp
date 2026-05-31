"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AI_ART_SCENARIOS, buildAiArtPrompt } from "@/lib/ai-art";
import type { ArtScenarioId } from "@/lib/ai-art";
import type { MatchRecord, ThemeId } from "@/lib/types";

const cardThemes: { id: ThemeId; label: string }[] = [
  { id: "default", label: "Free Default" },
  { id: "midnight-gold", label: "Midnight Gold" },
  { id: "celestial-noir", label: "Celestial Noir" },
  { id: "astral-minimalist", label: "Astral Minimalist" }
];

export function ShareCardStudio({ match }: { match: MatchRecord }) {
  const [theme, setTheme] = useState<ThemeId>(match.purchases.customization ? "midnight-gold" : "default");
  const [art, setArt] = useState<ArtScenarioId>(AI_ART_SCENARIOS[0].id);
  const [variant, setVariant] = useState("launch");
  const [copyStatus, setCopyStatus] = useState("Copy prompt");

  const selectedScenario = AI_ART_SCENARIOS.find((scenario) => scenario.id === art) || AI_ART_SCENARIOS[0];
  const effectiveTheme = theme === "default" || match.purchases.customization ? theme : "default";
  const params = new URLSearchParams({ theme: effectiveTheme, art, variant });
  const cardUrl = `/api/matches/${match.id}/share-card?${params.toString()}`;
  const downloadUrl = `${cardUrl}&download=1`;
  const prompt = useMemo(() => buildAiArtPrompt(match, art, variant), [match, art, variant]);

  function randomize() {
    setVariant(`${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`);
    setCopyStatus("Copy prompt");
  }

  async function copyPrompt() {
    await navigator.clipboard.writeText(prompt);
    setCopyStatus("Copied");
    window.setTimeout(() => setCopyStatus("Copy prompt"), 1400);
  }

  return (
    <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold">AI Art Studio</h2>
          <p className="mt-2 text-sm leading-6 text-bone/70">Pick a scenario to generate a unique AI-ready prompt and local story-card art. Premium unlock removes the watermark and opens all card themes.</p>
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[8px] border border-white/10 bg-void/60">
        <Image className="aspect-[9/16] w-full object-cover" src={cardUrl} alt={`${selectedScenario.label} share card preview`} width={360} height={640} unoptimized />
      </div>

      <div className="mt-5 grid gap-4">
        <label className="grid gap-2 text-sm text-bone/70">
          <span>AI scenario</span>
          <select className="field" value={art} onChange={(event) => setArt(event.target.value as ArtScenarioId)}>
            {AI_ART_SCENARIOS.map((scenario) => (
              <option key={scenario.id} value={scenario.id}>{scenario.label}</option>
            ))}
          </select>
          <span className="text-xs leading-5 text-bone/60">{selectedScenario.description}</span>
        </label>

        <label className="grid gap-2 text-sm text-bone/70">
          <span>Card theme</span>
          <select className="field" value={theme} onChange={(event) => setTheme(event.target.value as ThemeId)}>
            {cardThemes.map((cardTheme) => {
              const locked = cardTheme.id !== "default" && !match.purchases.customization;
              return (
                <option key={cardTheme.id} value={cardTheme.id} disabled={locked}>
                  {locked ? `${cardTheme.label} locked` : cardTheme.label}
                </option>
              );
            })}
          </select>
        </label>

        <div className="grid gap-2 sm:grid-cols-2">
          <button className="button-secondary" type="button" onClick={randomize}>Generate unique art</button>
          <a className="button-primary" href={downloadUrl}>Download SVG card</a>
        </div>

        <label className="grid gap-2 text-sm text-bone/70">
          <span>Provider prompt</span>
          <textarea className="field min-h-36 resize-y text-xs leading-5" readOnly value={prompt} />
        </label>

        <button className="button-secondary" type="button" onClick={copyPrompt}>{copyStatus}</button>
      </div>
    </section>
  );
}
