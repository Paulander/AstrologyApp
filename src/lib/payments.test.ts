import { afterEach, describe, expect, it } from "vitest";
import { createCheckout, stripeConfigured } from "@/lib/payments";

const originalEnv = { ...process.env };

afterEach(() => {
  process.env = { ...originalEnv };
});

describe("payments", () => {
  it("reports Stripe as unconfigured without keys", () => {
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_CUSTOMIZATION_PRICE_ID;
    expect(stripeConfigured("customization")).toBe(false);
  });

  it("returns demo unlock checkout when Stripe env is absent", async () => {
    delete process.env.STRIPE_SECRET_KEY;
    delete process.env.STRIPE_REPORT_PRICE_ID;
    const checkout = await createCheckout("match_123", "report", "http://localhost:3000");
    expect(checkout.mode).toBe("demo");
    expect(checkout.url).toBe("/api/matches/match_123/demo-unlock?product=report");
  });
});
