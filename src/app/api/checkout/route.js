import { NextResponse } from "next/server";
import { getProductById, getStoreSettings } from "@/lib/db/queries";
import { getSiteUrl } from "@/lib/stripe-config";
import { getStripe } from "@/lib/stripe";
import { isStripeConfigured } from "@/lib/stripe-config";
import { calculateShippingCost } from "@/lib/shipping";
 
export async function POST(request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      {
        error:
          "Stripe is not connected yet. The store owner needs to add API keys.",
        code: "STRIPE_NOT_CONFIGURED",
      },
      { status: 503 }
    );
  }
 
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
 
  const { items } = body;
 
  if (!Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ error: "Cart is empty" }, { status: 400 });
  }
 
  const store = await getStoreSettings();
  if (!store.shopOpen) {
    return NextResponse.json({ error: "Shop is temporarily closed" }, { status: 403 });
  }
 
  const maxQuantity = store.maxQuantity ?? 10;
  const lineItems = [];
  const siteUrl = getSiteUrl();
  let totalQuantity = 0;
 
  for (const item of items) {
    const product = await getProductById(item.id);
 
    if (!product || !product.active) {
      return NextResponse.json(
        { error: `Unknown product: ${item.id}` },
        { status: 400 }
      );
    }
 
    if (product.comingSoon) {
      return NextResponse.json(
        { error: `${product.title} is not available for purchase yet` },
        { status: 400 }
      );
    }
 
    const quantity = Math.min(
      maxQuantity,
      Math.max(1, Math.floor(Number(item.quantity) || 1))
    );
    totalQuantity += quantity;
 
    lineItems.push({
      price_data: {
        currency: "sek",
        unit_amount: product.price * 100,
        product_data: {
          name: product.title,
          images: [`${siteUrl}${product.image}`],
          metadata: {
            product_id: String(product.id),
          },
        },
      },
      quantity,
    });
  }
 
  const shippingCost = calculateShippingCost(totalQuantity);
  if (shippingCost > 0) {
    lineItems.push({
      price_data: {
        currency: "sek",
        unit_amount: shippingCost * 100,
        product_data: {
          name: "Shipping (PostNord)",
        },
      },
      quantity: 1,
    });
  }
 
  const stripe = getStripe();
 
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout/cancel`,
      shipping_address_collection: {
        // NOTE: the shipping cost above is calculated from the client's
        // *domestic* (Sweden) postage table. Restricted to SE until
        // international rates are provided — see chat notes.
        allowed_countries: ["SE"],
      },
      phone_number_collection: { enabled: true },
      billing_address_collection: "required",
      metadata: {
        source: "obele-web",
      },
    });
 
    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (error) {
    console.error("Stripe checkout error:", error);
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 }
    );
  }
}