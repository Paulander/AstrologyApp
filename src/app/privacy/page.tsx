import { Footer } from "@/app/components/Footer";

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-void">
      <section className="px-5 py-16">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-4xl font-black">Privacy Policy</h1>
          <div className="mt-8 space-y-5 leading-7 text-bone/75">
            <p>Astrology Match stores only the local match data needed to show results, regenerate cards, verify demo or Stripe unlocks, and generate reports.</p>
            <p>Profile or bio text is used at creation time as a fallback signal and is not stored in the local database. Avatar URLs are stored only when explicitly submitted so the card can be regenerated later.</p>
            <p>External social scraping is not enabled in this MVP. Future resolver integrations should use authorized APIs or reputable data providers with clear consent and documentation.</p>
            <p>You can delete a match record from the data deletion page. In local demo mode, records live in the project’s .data directory.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
