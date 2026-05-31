"use client";

import { FormEvent, useState } from "react";

export function DeleteForm({ initialMatchId = "" }: { initialMatchId?: string }) {
  const [matchId, setMatchId] = useState(initialMatchId);
  const [status, setStatus] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Deleting...");
    const response = await fetch(`/api/matches/${encodeURIComponent(matchId)}`, { method: "DELETE" });
    const data = (await response.json()) as { deleted?: boolean };
    setStatus(response.ok && data.deleted ? "Deleted. The local match record has been removed." : "No matching local record was found.");
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl space-y-5">
      <label className="grid gap-2 text-sm text-bone/70">
        <span>Match id</span>
        <input className="field" value={matchId} onChange={(event) => setMatchId(event.target.value)} required />
      </label>
      <button className="button-primary" type="submit">Delete match data</button>
      {status ? <p className="text-sm text-bone/70">{status}</p> : null}
    </form>
  );
}
