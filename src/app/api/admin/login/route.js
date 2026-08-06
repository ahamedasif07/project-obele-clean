import { NextResponse } from "next/server";
import {
  createAdminSession,
  getSessionCookieOptions,
  verifyAdminPassword,
} from "@/lib/auth";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { password } = body;
  if (!password) {
    return NextResponse.json({ error: "Password required" }, { status: 400 });
  }

  const valid = await verifyAdminPassword(password);
  if (!valid) {
    return NextResponse.json({ error: "Invalid password" }, { status: 401 });
  }

  const token = await createAdminSession();
  const opts = getSessionCookieOptions();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(opts.name, token, opts);
  return response;
}
