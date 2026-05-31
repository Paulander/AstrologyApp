import { NextResponse } from "next/server";
import Stripe from "stripe";
import { updateUnlock } from "@/lib/storage";
import type { ProductKind } from "@/lib/types";

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Stripe webhook is not configured." }, { status: 400 });
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2024-12-18.acacia"
  });
  const signature = request.headers.get("stripe-signature");
  if (!signature) return NextResponse.json({ error: "Missing Stripe signature." }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(await request.text(), signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch {
    return NextResponse.json({ error: "Invalid Stripe signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const matchId = session.metadata?.matchId;
    const product = session.metadata?.product;
    if (matchId && (product === "customization" || product === "report")) {
      await updateUnlock(matchId, product as ProductKind);
    }
  }

  return NextResponse.json({ received: true });
}
