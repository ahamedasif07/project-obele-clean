import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import { getDashboardStats } from "@/lib/db/queries";
import { getVisitorAnalyticsSummary } from "@/lib/db/analytics";
import { isStripeConfigured } from "@/lib/stripe-config";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const [stats, visitors] = await Promise.all([
    getDashboardStats(),
    getVisitorAnalyticsSummary(),
  ]);
  return NextResponse.json({
    ...stats,
    ...visitors,
    stripeConnected: isStripeConfigured(),
  });
}
