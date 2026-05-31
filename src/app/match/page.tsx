import Link from "next/link";
import { Footer } from "@/app/components/Footer";
import { MatchForm } from "@/app/match/MatchForm";

export default function MatchPage() {
  return (
    <main className="min-h-screen bg-void">
      <section className="border-b border-white/10 bg-[linear-gradient(135deg,#070707,#171111_55%,#21141c)] px-5 py-8">
        <div className="mx-auto max-w-6xl">
          <Link href="/" className="text-sm font-bold uppercase tracking-[0.18em] text-bone/60">Astrology Match</Link>
          <h1 className="mt-10 max-w-3xl text-4xl font-black leading-tight text-bone md:text-6xl">Run the match.</h1>
          <p className="mt-4 max-w-2xl text-bone/70">Use exact birth details for a sharper reading, or fall back to names, handles, and profile text for a deterministic entertainment result.</p>
        </div>
      </section>
      <section className="px-5 py-10">
        <div className="mx-auto max-w-6xl">
          <MatchForm />
        </div>
      </section>
      <Footer />
    </main>
  );
}
