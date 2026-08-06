import { NextResponse } from "next/server";
import { requireAdminSession, unauthorizedResponse } from "@/lib/admin-api";
import {
  getLiveVisitorCount,
  getLiveVisitors,
  getVisitorLogs,
  getVisitorAnalyticsSummary,
  getAnalyticsStorageType,
} from "@/lib/db/analytics";

export async function GET(request) {
  const session = await requireAdminSession();
  if (!session) return unauthorizedResponse();

  const { searchParams } = new URL(request.url);
  const view = searchParams.get("view") || "summary";

  if (view === "live") {
    const visitors = await getLiveVisitors();
    return NextResponse.json({ liveCount: visitors.length, visitors });
  }

  if (view === "logs") {
    const todayOnly = searchParams.get("today") === "1";
    const limit = Math.min(Number(searchParams.get("limit")) || 100, 500);
    const logs = await getVisitorLogs({ limit, todayOnly });
    return NextResponse.json({ logs });
  }

  const [summary, liveCount, liveVisitors, recentLogs] = await Promise.all([
    getVisitorAnalyticsSummary(),
    getLiveVisitorCount(),
    getLiveVisitors(),
    getVisitorLogs({ limit: 200 }),
  ]);

  return NextResponse.json({
    ...summary,
    liveCount,
    liveVisitors,
    recentLogs,
    storage: getAnalyticsStorageType(),
  });
}
