import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import { listOrders } from "@/lib/db/queries";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();
  const orders = await listOrders();
  return NextResponse.json(orders);
}
