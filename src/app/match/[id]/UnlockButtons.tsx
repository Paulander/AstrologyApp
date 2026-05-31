"use client";

import { useState } from "react";
import type { ProductKind } from "@/lib/types";

export function UnlockButtons({ matchId, reportUnlocked }: { matchId: string; reportUnlocked: boolean }) {
  const [loading, setLoading] = useState<ProductKind | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function checkout(product: ProductKind) {
    setLoading(product);
    setError(null);
    const response = await fetch("/api/checkout", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ matchId, product })
    });
    const data = (await response.json()) as { url?: string; error?: string };
    if (!response.ok || !data.url) {
      setError(data.error || "Checkout could not start.");
      setLoading(null);
      return;
    }
    window.location.href = data.url;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button className="button-primary" type="button" onClick={() => checkout("customization")} disabled={loading !== null}>
        {loading === "customization" ? "Opening..." : "$1.99 Customization"}
      </button>
      {reportUnlocked ? (
        <a className="button-secondary" href={`/api/matches/${matchId}/report`}>Download PDF</a>
      ) : (
        <button className="button-secondary" type="button" onClick={() => checkout("report")} disabled={loading !== null}>
          {loading === "report" ? "Opening..." : "$4.99 PDF Report"}
        </button>
      )}
      {error ? <p className="text-sm text-ember sm:col-span-2">{error}</p> : null}
    </div>
  );
}
