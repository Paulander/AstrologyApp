import { NextResponse } from "next/server";
import { createMatch } from "@/lib/storage";
import type { PersonInput } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { personA?: PersonInput; personB?: PersonInput; acceptedTerms?: boolean };
  if (!body.acceptedTerms) {
    return NextResponse.json({ error: "Privacy and entertainment terms must be accepted." }, { status: 400 });
  }
  if (!body.personA?.nameOrHandle?.trim() || !body.personB?.nameOrHandle?.trim()) {
    return NextResponse.json({ error: "Both people need a name or handle." }, { status: 400 });
  }

  const match = await createMatch(body.personA, body.personB);
  return NextResponse.json({ matchId: match.id, precisionMode: match.result.precisionMode });
}
