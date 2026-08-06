import { NextResponse } from "next/server";
import {
  isStripeConfigured,
  isStripeWebhookConfigured,
} from "@/lib/stripe-config";

export async function GET() {
  return NextResponse.json({
    configured: isStripeConfigured(),
    webhookConfigured: isStripeWebhookConfigured(),
  });
}
