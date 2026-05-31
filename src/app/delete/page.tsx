import { Footer } from "@/app/components/Footer";
import { DeleteForm } from "@/app/delete/DeleteForm";

export default async function DeletePage({ searchParams }: { searchParams: Promise<{ matchId?: string }> }) {
  const { matchId } = await searchParams;
  return (
    <main className="min-h-screen bg-void">
      <section className="px-5 py-16">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-black">Data deletion</h1>
          <p className="mt-4 max-w-2xl text-bone/70">Remove a locally stored match record, including submitted names, handles, optional avatar URLs, generated result JSON, and unlock flags.</p>
          <div className="mt-8">
            <DeleteForm initialMatchId={matchId || ""} />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
