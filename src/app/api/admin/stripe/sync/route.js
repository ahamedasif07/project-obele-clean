import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import { getStripe } from "@/lib/stripe";
import { isStripeConfigured } from "@/lib/stripe-config";
import { getOrderByStripeSession, createOrder } from "@/lib/db/queries";

export async function POST() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  const stripe = getStripe();
  const sessions = await stripe.checkout.sessions.list({ limit: 50, status: "complete" });
  let synced = 0;

  for (const s of sessions.data) {
    const existing = await getOrderByStripeSession(s.id);
    if (existing) continue;

    const lineItems = await stripe.checkout.sessions.listLineItems(s.id, { limit: 100 });
    const items = lineItems.data.map((li) => ({
      title: li.description,
      quantity: li.quantity,
      amount: li.amount_total,
    }));

    await createOrder({
      stripeSessionId: s.id,
      stripePaymentIntent: typeof s.payment_intent === "string" ? s.payment_intent : s.payment_intent?.id,
      status: "paid",
      customerEmail: s.customer_details?.email ?? s.customer_email,
      customerPhone: s.customer_details?.phone,
      customerName: s.customer_details?.name,
      shipping: s.shipping_details ?? s.collected_information?.shipping_details ?? {},
      items,
      totalAmount: s.amount_total ?? 0,
      currency: s.currency ?? "sek",
    });
    synced += 1;
  }

  return NextResponse.json({ synced, total: sessions.data.length });
}
