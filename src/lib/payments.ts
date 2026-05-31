import Stripe from "stripe";
import type { ProductKind } from "@/lib/types";

export type CheckoutResult =
  | { mode: "stripe"; url: string }
  | { mode: "demo"; url: string; reason: string };

export function stripeConfigured(product: ProductKind): boolean {
  const priceId = product === "customization" ? process.env.STRIPE_CUSTOMIZATION_PRICE_ID : process.env.STRIPE_REPORT_PRICE_ID;
  return Boolean(process.env.STRIPE_SECRET_KEY && priceId);
}

export async function createCheckout(matchId: string, product: ProductKind, origin: string): Promise<CheckoutResult> {
  if (!stripeConfigured(product)) {
    return {
      mode: "demo",
      url: `/api/matches/${matchId}/demo-unlock?product=${product}`,
      reason: "Stripe keys or price IDs are missing, so demo unlock is available."
    };
  }

  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: "2024-12-18.acacia"
  });
  const price = product === "customization" ? process.env.STRIPE_CUSTOMIZATION_PRICE_ID : process.env.STRIPE_REPORT_PRICE_ID;
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [{ price, quantity: 1 }],
    success_url: `${origin}/match/${matchId}?checkout=success&product=${product}`,
    cancel_url: `${origin}/match/${matchId}?checkout=cancelled`,
    metadata: { matchId, product }
  });

  return { mode: "stripe", url: session.url || `${origin}/match/${matchId}` };
}
