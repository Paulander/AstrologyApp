import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/app/components/Footer";
import { ShareCardStudio } from "@/app/match/[id]/ShareCardStudio";
import { UnlockButtons } from "@/app/match/[id]/UnlockButtons";
import { getMatch } from "@/lib/storage";
import type { MatchRecord, MoonPhase, ThemeId } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const match = await getMatch(id);
  if (!match) notFound();
  const currentTheme: ThemeId = match.purchases.customization ? "midnight-gold" : "default";

  return (
    <main className="min-h-screen bg-void">
      <section className="border-b border-white/10 bg-[linear-gradient(135deg,#070707,#171111_55%,#24131c)] px-5 py-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm font-bold uppercase tracking-[0.18em] text-bone/60">Astrology Match</Link>
          <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-specter">{match.result.precisionMode === "high" ? "High precision synastry mode" : "Fallback calibration mode"}</p>
              <h1 className="mt-4 text-6xl font-black leading-none text-bone md:text-8xl">{match.result.score}%</h1>
              <p className="mt-4 text-2xl font-bold text-brass">Cosmic Alignment</p>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-bone/75">{match.result.verdict}</p>
              {match.result.fallbackWarning ? <p className="mt-5 rounded-md border border-ember/50 bg-ember/10 p-4 text-sm leading-6 text-bone/80">{match.result.fallbackWarning}</p> : null}
            </div>
            <div className="mx-auto w-full max-w-[320px]">
              <Image className="aspect-[9/16] w-full rounded-[8px] border border-white/20 object-cover shadow-glow" src={`/api/matches/${match.id}/share-card?theme=${currentTheme}&art=lunar-noir&variant=hero`} alt="Share card preview" width={360} height={640} unoptimized />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-10">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-8">
            <MoonSection match={match} />
            <SynastryTable match={match} />
          </div>
          <aside className="space-y-5">
            <ShareCardStudio match={match} />
            <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold">Unlocks</h2>
              <p className="mt-2 text-sm leading-6 text-bone/70">Stripe Checkout runs when price IDs are configured. Otherwise the buttons route to clearly labeled demo unlocks.</p>
              <div className="mt-5">
                <UnlockButtons matchId={match.id} reportUnlocked={match.purchases.report} />
              </div>
            </section>
            <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
              <h2 className="text-xl font-bold">Data</h2>
              <p className="mt-2 text-sm leading-6 text-bone/70">Match id: {match.id}</p>
              <Link className="button-secondary mt-5 w-full" href={`/delete?matchId=${match.id}`}>Delete submitted data</Link>
            </section>
          </aside>
        </div>
      </section>
      <Footer />
    </main>
  );
}

function MoonSection({ match }: { match: MatchRecord }) {
  return (
    <section className="rounded-[8px] border border-white/10 bg-white/[0.04] p-5">
      <h2 className="text-2xl font-bold">Moon Phase Soulmate Visualization</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-[240px_1fr] md:items-center">
        <div className="relative h-56">
          <Moon phase={match.result.moonA} className="absolute left-5 top-8" />
          <Moon phase={match.result.moonB} className="absolute right-5 top-8 mix-blend-screen" />
          <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/70" />
        </div>
        <div className="grid gap-4 text-sm leading-6 text-bone/75">
          <p><span className="font-bold text-bone">{displayName(match.personA)}</span>: {match.result.moonA.name}, {match.result.moonA.illumination}% illuminated, {match.result.sunSignA} sun.</p>
          <p><span className="font-bold text-bone">{displayName(match.personB)}</span>: {match.result.moonB.name}, {match.result.moonB.illumination}% illuminated, {match.result.sunSignB} sun.</p>
        </div>
      </div>
    </section>
  );
}

function Moon({ phase, className }: { phase: MoonPhase; className?: string }) {
  const shift = (phase.index - 3.5) * 5;
  return (
    <div className={`h-36 w-36 rounded-full bg-bone shadow-glow ${className || ""}`}>
      <div className="h-36 w-36 rounded-full bg-plasma/80" style={{ transform: `translateX(${shift}px)` }} />
    </div>
  );
}

function SynastryTable({ match }: { match: MatchRecord }) {
  return (
    <section className="overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.04]">
      <div className="p-5">
        <h2 className="text-2xl font-bold">Synastry-Style Match Table</h2>
        <p className="mt-2 text-sm text-bone/60">Deterministic pseudo-astrology, structured to be replaceable with a real ephemeris later.</p>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-[980px] border-t border-white/10 text-left text-sm">
          <thead className="bg-white/[0.06] text-xs uppercase tracking-[0.14em] text-bone/60">
            <tr>
              <th className="px-4 py-3">Row</th>
              <th className="px-4 py-3">Match Indicator</th>
              <th className="px-4 py-3">Chart 1 Coordinate</th>
              <th className="px-4 py-3">Chart 2 Coordinate</th>
              <th className="px-4 py-3">Calculated Aspect</th>
              <th className="px-4 py-3">Orb Deviation</th>
              <th className="px-4 py-3">Compatibility Weight</th>
              <th className="px-4 py-3">Relationship Dynamics</th>
            </tr>
          </thead>
          <tbody>
            {match.result.synastryRows.map((row) => (
              <tr key={row.label} className="border-t border-white/10 align-top">
                <td className="px-4 py-4 font-bold text-bone">{row.label}</td>
                <td className="px-4 py-4 text-brass">{row.matchIndicator}</td>
                <td className="px-4 py-4 text-bone/70">{row.chart1Coordinate}</td>
                <td className="px-4 py-4 text-bone/70">{row.chart2Coordinate}</td>
                <td className="px-4 py-4 text-specter">{row.calculatedAspect}</td>
                <td className="px-4 py-4 text-bone/70">{row.orbDeviation}</td>
                <td className="px-4 py-4 text-bone/70">{row.compatibilityWeight}</td>
                <td className="px-4 py-4 text-bone/70">{row.relationshipDynamics}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function displayName(person: { displayName?: string; nameOrHandle: string; socialHandle?: string }) {
  return person.displayName || person.socialHandle || person.nameOrHandle;
}
