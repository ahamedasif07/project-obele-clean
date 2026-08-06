import Stripe from "stripe";
import { isStripeConfigured } from "./stripe-config";

let stripeClient = null;

export function getStripe() {
  if (!isStripeConfigured()) {
    return null;
  }

  if (!stripeClient) {
    stripeClient = new Stripe(process.env.STRIPE_SECRET_KEY);
  }

  return stripeClient;
}
