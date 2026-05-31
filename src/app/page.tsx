import Link from "next/link";
import { Footer } from "@/app/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen star-grid">
      <section className="mx-auto grid min-h-[86vh] max-w-6xl content-center gap-10 px-5 py-16 lg:grid-cols-[1fr_420px] lg:items-center">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-bold uppercase tracking-[0.22em] text-specter">Moon phase + synastry in 30 seconds</p>
          <h1 className="text-5xl font-black leading-[0.98] text-bone md:text-7xl">Are you cosmically compatible?</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-bone/75">
            Run the match they secretly want to see. Enter two names, birth details when you have them, or fallback social
            signals when you do not.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link className="button-primary" href="/match">Check compatibility</Link>
            <a className="button-secondary" href="#sample">View sample card</a>
          </div>
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-3 text-sm text-bone/70">
            <div className="border-t border-brass pt-3">Free score</div>
            <div className="border-t border-specter pt-3">Share card</div>
            <div className="border-t border-plasma pt-3">Optional PDF</div>
          </div>
        </div>
        <div id="sample" className="mx-auto w-full max-w-[320px]">
          <div className="aspect-[9/16] rounded-[8px] border border-white/20 bg-[linear-gradient(155deg,#070707,#27151f_55%,#d6b66f)] p-6 shadow-glow">
            <div className="text-center text-xs font-bold uppercase tracking-[0.28em] text-bone/70">Astrology Match</div>
            <div className="mt-12 text-center text-3xl font-black">Ari + Sol</div>
            <div className="mx-auto mt-10 h-36 w-36 rounded-full border border-bone/50 bg-[radial-gradient(circle,#f7f2e8_0_44%,#39d0c0_45%_64%,transparent_65%)]" />
            <div className="mt-12 text-center text-7xl font-black">86%</div>
            <div className="mt-3 text-center text-sm uppercase tracking-[0.16em] text-specter">Cosmic Alignment</div>
            <div className="mt-10 space-y-3 text-sm text-bone/80">
              <p className="border-t border-bone/20 pt-3">Venus-Mars Passion: Trine within 2.1 deg</p>
              <p className="border-t border-bone/20 pt-3">Moon-Moon Resonance: Sextile within 3.8 deg</p>
            </div>
            <div className="mt-12 text-center text-xs uppercase tracking-[0.18em] text-bone/60">Free preview</div>
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
          {[
            ["Crush checks", "Run the match before the first date, after the first date, or before you text back."],
            ["Ex audits", "Turn unresolved curiosity into a dramatic, shareable moon phase card."],
            ["Group chat fuel", "Compare friends, celebrities, fictional couples, and situationships in seconds."]
          ].map(([title, copy]) => (
            <article key={title} className="border-t border-brass/70 pt-4">
              <h2 className="text-xl font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-bone/70">{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "Astrology Match",
            applicationCategory: "EntertainmentApplication",
            operatingSystem: "Web",
            offers: [
              { "@type": "Offer", price: "0", priceCurrency: "USD", name: "Basic compatibility match" },
              { "@type": "Offer", price: "1.99", priceCurrency: "USD", name: "Celestial Customization Pack" },
              { "@type": "Offer", price: "4.99", priceCurrency: "USD", name: "Sacred Mirror Synastry Report" }
            ]
          })
        }}
      />
      <Footer />
    </main>
  );
}
