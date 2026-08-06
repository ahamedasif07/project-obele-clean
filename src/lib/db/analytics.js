import { desc, gte } from "drizzle-orm";
import { ensureDb } from "./client";
import { visitorSessions, visitorLogs } from "./schema";
import {
  isRedisAnalyticsAvailable,
  recordVisitorVisitRedis,
  getLiveVisitorsRedis,
  getVisitorLogsRedis,
  getVisitorAnalyticsSummaryRedis,
} from "../analytics-redis";
import {
  isBlobAnalyticsAvailable,
  recordVisitorVisitBlob,
  getLiveVisitorsBlob,
  getVisitorLogsBlob,
  getVisitorAnalyticsSummaryBlob,
} from "../analytics-blob";

const LIVE_WINDOW_MS = 90 * 1000;

function now() {
  return new Date().toISOString();
}

function liveCutoff() {
  return new Date(Date.now() - LIVE_WINDOW_MS).toISOString();
}

function mapSession(row) {
  if (!row) return null;
  return {
    sessionId: row.sessionId,
    ip: row.ip,
    country: row.country,
    region: row.region,
    city: row.city,
    userAgent: row.userAgent,
    currentPage: row.currentPage,
    referrer: row.referrer,
    firstSeenAt: row.firstSeenAt,
    lastSeenAt: row.lastSeenAt,
  };
}

function mapLog(row) {
  if (!row) return null;
  return {
    id: row.id,
    sessionId: row.sessionId,
    ip: row.ip,
    country: row.country,
    region: row.region,
    city: row.city,
    userAgent: row.userAgent,
    page: row.page,
    referrer: row.referrer,
    createdAt: row.createdAt,
  };
}

export function getAnalyticsStorageType() {
  if (isRedisAnalyticsAvailable()) return "redis";
  if (isBlobAnalyticsAvailable()) return "blob";
  if (process.env.VERCEL) return "unavailable";
  return "postgres";
}

export function formatVisitorLocation(visitor) {
  const parts = [visitor.city, visitor.region, visitor.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "Okänd plats";
}

export async function recordVisitorVisit(data) {
  if (isRedisAnalyticsAvailable()) {
    return recordVisitorVisitRedis(data);
  }
  if (isBlobAnalyticsAvailable()) {
    return recordVisitorVisitBlob(data);
  }

  const db = await ensureDb();
  const ts = now();

  const sessionValues = {
    sessionId: data.sessionId,
    ip: data.ip ?? null,
    country: data.country ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    userAgent: data.userAgent ?? null,
    currentPage: data.page ?? null,
    referrer: data.referrer ?? null,
    firstSeenAt: ts,
    lastSeenAt: ts,
  };

  await db
    .insert(visitorSessions)
    .values(sessionValues)
    .onConflictDoUpdate({
      target: visitorSessions.sessionId,
      set: {
        ip: sessionValues.ip,
        country: sessionValues.country,
        region: sessionValues.region,
        city: sessionValues.city,
        userAgent: sessionValues.userAgent,
        currentPage: sessionValues.currentPage,
        referrer: sessionValues.referrer,
        lastSeenAt: ts,
      },
    });

  await db.insert(visitorLogs).values({
    sessionId: data.sessionId,
    ip: data.ip ?? null,
    country: data.country ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    userAgent: data.userAgent ?? null,
    page: data.page ?? "/",
    referrer: data.referrer ?? null,
    createdAt: ts,
  });
}

export async function getLiveVisitorCount() {
  if (isRedisAnalyticsAvailable()) {
    const live = await getLiveVisitorsRedis();
    return live.length;
  }
  if (isBlobAnalyticsAvailable()) {
    const live = await getLiveVisitorsBlob();
    return live.length;
  }

  const db = await ensureDb();
  const cutoff = liveCutoff();
  const rows = await db
    .select()
    .from(visitorSessions)
    .where(gte(visitorSessions.lastSeenAt, cutoff));
  return rows.length;
}

export async function getLiveVisitors() {
  if (isRedisAnalyticsAvailable()) return getLiveVisitorsRedis();
  if (isBlobAnalyticsAvailable()) return getLiveVisitorsBlob();

  const db = await ensureDb();
  const cutoff = liveCutoff();
  const rows = await db
    .select()
    .from(visitorSessions)
    .where(gte(visitorSessions.lastSeenAt, cutoff))
    .orderBy(desc(visitorSessions.lastSeenAt));
  return rows.map(mapSession);
}

export async function getVisitorLogs({ limit = 100, todayOnly = false } = {}) {
  if (isRedisAnalyticsAvailable()) {
    const logs = await getVisitorLogsRedis({ limit: Math.max(limit, 200) });
    if (!todayOnly) return logs;
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    return logs.filter((log) => new Date(log.createdAt) >= startOfDay).slice(0, limit);
  }

  if (isBlobAnalyticsAvailable()) {
    const logs = await getVisitorLogsBlob({ limit: Math.max(limit, 200) });
    if (!todayOnly) return logs.slice(0, limit);
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    return logs.filter((log) => new Date(log.createdAt) >= startOfDay).slice(0, limit);
  }

  const db = await ensureDb();

  if (todayOnly) {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const rows = await db
      .select()
      .from(visitorLogs)
      .where(gte(visitorLogs.createdAt, startOfDay.toISOString()))
      .orderBy(desc(visitorLogs.createdAt))
      .limit(limit);
    return rows.map(mapLog);
  }

  const rows = await db
    .select()
    .from(visitorLogs)
    .orderBy(desc(visitorLogs.createdAt))
    .limit(limit);
  return rows.map(mapLog);
}

export async function getVisitorAnalyticsSummary() {
  if (isRedisAnalyticsAvailable()) return getVisitorAnalyticsSummaryRedis();
  if (isBlobAnalyticsAvailable()) return getVisitorAnalyticsSummaryBlob();

  const db = await ensureDb();
  const cutoff = liveCutoff();
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [live, todayLogs] = await Promise.all([
    db.select().from(visitorSessions).where(gte(visitorSessions.lastSeenAt, cutoff)),
    db
      .select()
      .from(visitorLogs)
      .where(gte(visitorLogs.createdAt, startOfDay.toISOString())),
  ]);

  const uniqueToday = new Set(todayLogs.map((l) => l.sessionId)).size;

  return {
    liveCount: live.length,
    todayPageViews: todayLogs.length,
    todayUniqueVisitors: uniqueToday,
  };
}
