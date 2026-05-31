import { NextResponse } from "next/server";
import { createCheckout } from "@/lib/payments";
import { getMatch } from "@/lib/storage";
import type { ProductKind } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as { matchId?: string; product?: ProductKind };
  if (!body.matchId || !isProduct(body.product)) {
    return NextResponse.json({ error: "A match id and product are required." }, { status: 400 });
  }
  const match = await getMatch(body.matchId);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });

  const origin = request.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || new URL(request.url).origin;
  const checkout = await createCheckout(body.matchId, body.product, origin);
  return NextResponse.json(checkout);
}

function isProduct(product: unknown): product is ProductKind {
  return product === "customization" || product === "report";
}
