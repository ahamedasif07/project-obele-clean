import { NextResponse } from "next/server";
import { recordVisitorVisit, getAnalyticsStorageType } from "@/lib/db/analytics";
import {
  getClientIp,
  getGeoFromRequest,
  getUserAgent,
} from "@/lib/analytics-server";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  const { sessionId, page, referrer } = body;

  if (!sessionId || typeof sessionId !== "string" || sessionId.length > 64) {
    return NextResponse.json({ error: "Invalid session" }, { status: 400 });
  }

  const geo = getGeoFromRequest(request);

  try {
    await recordVisitorVisit({
      sessionId,
      page: typeof page === "string" ? page.slice(0, 500) : "/",
      referrer: typeof referrer === "string" ? referrer.slice(0, 500) : null,
      ip: getClientIp(request),
      country: geo.country,
      region: geo.region,
      city: geo.city,
      userAgent: getUserAgent(request),
    });
  } catch (error) {
    console.error("Analytics ping failed:", error);
    const message =
      getAnalyticsStorageType() === "unavailable"
        ? "Analytics storage not configured on Vercel"
        : "Could not record visit";
    return NextResponse.json({ error: message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
