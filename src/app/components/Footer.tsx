import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-void px-5 py-8 text-xs leading-relaxed text-bone/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <p className="max-w-3xl">
          This application is provided exclusively for entertainment, personal validation, and social novelty purposes.
          Astrological synastry is not a science and does not constitute professional psychological, relationship, legal,
          medical, or financial advice. The operators assume no liability for relationship outcomes, personal decisions,
          or actions taken based on compatibility metrics.
        </p>
        <nav className="flex shrink-0 gap-4 text-bone/80">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/delete">Delete data</Link>
        </nav>
      </div>
    </footer>
  );
}
