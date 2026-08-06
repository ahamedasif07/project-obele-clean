import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import {
  isStripeConfigured,
  isStripeWebhookConfigured,
} from "@/lib/stripe-config";
import { getOrderByStripeSession, createOrder } from "@/lib/db/queries";

export async function POST(request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe is not configured" },
      { status: 503 }
    );
  }

  if (!isStripeWebhookConfigured()) {
    return NextResponse.json(
      { error: "Stripe webhook secret is not configured" },
      { status: 503 }
    );
  }

  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature");

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (error) {
    console.error("Stripe webhook signature verification failed:", error.message);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const existing = await getOrderByStripeSession(session.id);

    if (!existing) {
      let items = [];
      try {
        const lineItems = await stripe.checkout.sessions.listLineItems(session.id, {
          limit: 100,
        });
        items = lineItems.data.map((li) => ({
          title: li.description,
          quantity: li.quantity,
          amount: li.amount_total,
        }));
      } catch (error) {
        console.error("Could not fetch line items:", error.message);
      }

      await createOrder({
        stripeSessionId: session.id,
        stripePaymentIntent:
          typeof session.payment_intent === "string"
            ? session.payment_intent
            : session.payment_intent?.id,
        status: "paid",
        customerEmail: session.customer_details?.email ?? session.customer_email,
        customerPhone: session.customer_details?.phone,
        customerName: session.customer_details?.name,
        shipping:
          session.shipping_details ??
          session.collected_information?.shipping_details ??
          {},
        items,
        totalAmount: session.amount_total ?? 0,
        currency: session.currency ?? "sek",
      });
    }

    console.log("Payment completed:", session.id, session.customer_details?.email);
  }

  return NextResponse.json({ received: true });
}
