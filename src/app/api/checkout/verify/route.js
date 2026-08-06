import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";
import { isStripeConfigured } from "@/lib/stripe-config";
import { getOrderByStripeSession, createOrder } from "@/lib/db/queries";

export async function POST(request) {
  if (!isStripeConfigured()) {
    return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  const { sessionId } = body;
  if (!sessionId) {
    return NextResponse.json({ error: "Missing sessionId" }, { status: 400 });
  }

  const stripe = getStripe();

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (session.payment_status !== "paid") {
      return NextResponse.json({ error: "Payment not completed" }, { status: 402 });
    }

    // Check if order already saved (webhook may have done it)
    const existing = await getOrderByStripeSession(sessionId);
    if (existing) {
      return NextResponse.json({ order: existing, alreadyExisted: true });
    }

    // Fetch line items
    let items = [];
    try {
      const lineItems = await stripe.checkout.sessions.listLineItems(sessionId, { limit: 100 });
      items = lineItems.data.map((li) => ({
        title: li.description,
        quantity: li.quantity,
        amount: li.amount_total,
      }));
    } catch (err) {
      console.error("Could not fetch line items:", err.message);
    }

    const order = await createOrder({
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

    return NextResponse.json({ order });
  } catch (error) {
    console.error("Checkout verify error:", error);
    return NextResponse.json({ error: "Could not verify session" }, { status: 500 });
  }
}
