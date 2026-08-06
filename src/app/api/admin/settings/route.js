import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import {
  getBusinessSettings,
  updateBusinessSettings,
  getStoreSettings,
  updateStoreSettings,
} from "@/lib/db/queries";

export async function GET() {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const [business, store] = await Promise.all([
    getBusinessSettings(),
    getStoreSettings(),
  ]);
  return NextResponse.json({ business, store });
}

export async function PATCH(request) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (body.business) {
    await updateBusinessSettings(body.business);
  }
  if (body.store) {
    await updateStoreSettings(body.store);
  }

  return NextResponse.json({ ok: true });
}
