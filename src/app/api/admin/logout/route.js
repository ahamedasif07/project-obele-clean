import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE_NAME, getSessionCookieOptions } from "@/lib/auth";

export async function POST() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);

  const opts = getSessionCookieOptions();
  const response = NextResponse.json({ ok: true });
  response.cookies.set(COOKIE_NAME, "", {
    ...opts,
    maxAge: 0,
    expires: new Date(0),
  });
  return response;
}
