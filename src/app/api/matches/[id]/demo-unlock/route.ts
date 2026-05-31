import { NextResponse } from "next/server";
import { updateUnlock } from "@/lib/storage";
import type { ProductKind } from "@/lib/types";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const url = new URL(request.url);
  const product = normalizeProduct(url.searchParams.get("product"));
  if (!product) return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  const match = await updateUnlock(id, product);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });
  return NextResponse.redirect(new URL(`/match/${id}?demo=${product}`, request.url));
}

export async function POST(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = (await request.json()) as { product?: ProductKind };
  const product = normalizeProduct(body.product);
  if (!product) return NextResponse.json({ error: "Unknown product." }, { status: 400 });
  const match = await updateUnlock(id, product);
  if (!match) return NextResponse.json({ error: "Match not found." }, { status: 404 });
  return NextResponse.json({ unlocked: product, purchases: match.purchases });
}

function normalizeProduct(product: string | null | undefined): ProductKind | null {
  return product === "customization" || product === "report" ? product : null;
}
