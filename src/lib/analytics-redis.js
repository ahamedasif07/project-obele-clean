import { Redis } from "@upstash/redis";

const LOGS_KEY = "obele:visitor:logs";
const LIVE_SET_KEY = "obele:visitor:live";
const SESSION_PREFIX = "obele:visitor:session:";
const LIVE_TTL_SECONDS = 120;
const MAX_LOGS = 500;

function getRedis() {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token =
    process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

  if (!url || !token) return null;

  return new Redis({ url, token });
}

export function isRedisAnalyticsAvailable() {
  return Boolean(getRedis());
}

function mapSession(session) {
  if (!session) return null;
  return session;
}

function mapLog(log, index) {
  return {
    id: log.id ?? index,
    sessionId: log.sessionId,
    ip: log.ip,
    country: log.country,
    region: log.region,
    city: log.city,
    userAgent: log.userAgent,
    page: log.page,
    referrer: log.referrer,
    createdAt: log.createdAt,
  };
}

export async function recordVisitorVisitRedis(data) {
  const redis = getRedis();
  if (!redis) throw new Error("Redis not configured");

  const ts = Date.now();
  const iso = new Date(ts).toISOString();
  const sessionKey = `${SESSION_PREFIX}${data.sessionId}`;

  const existing = await redis.get(sessionKey);
  const session = {
    sessionId: data.sessionId,
    ip: data.ip ?? null,
    country: data.country ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    userAgent: data.userAgent ?? null,
    currentPage: data.page ?? null,
    referrer: data.referrer ?? null,
    firstSeenAt: existing?.firstSeenAt ?? iso,
    lastSeenAt: iso,
  };

  await redis.set(sessionKey, session, { ex: LIVE_TTL_SECONDS });
  await redis.sadd(LIVE_SET_KEY, data.sessionId);

  const logEntry = {
    id: `${data.sessionId}-${ts}`,
    sessionId: data.sessionId,
    ip: data.ip ?? null,
    country: data.country ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    userAgent: data.userAgent ?? null,
    page: data.page ?? "/",
    referrer: data.referrer ?? null,
    createdAt: iso,
  };

  await redis.lpush(LOGS_KEY, logEntry);
  await redis.ltrim(LOGS_KEY, 0, MAX_LOGS - 1);
}

export async function getLiveVisitorsRedis() {
  const redis = getRedis();
  if (!redis) return [];

  const sessionIds = await redis.smembers(LIVE_SET_KEY);
  if (!sessionIds?.length) return [];

  const sessions = await Promise.all(
    sessionIds.map(async (id) => {
      const session = await redis.get(`${SESSION_PREFIX}${id}`);
      if (!session) {
        await redis.srem(LIVE_SET_KEY, id);
        return null;
      }
      return mapSession(session);
    })
  );

  return sessions
    .filter(Boolean)
    .sort((a, b) => new Date(b.lastSeenAt) - new Date(a.lastSeenAt));
}

export async function getVisitorLogsRedis({ limit = 100 } = {}) {
  const redis = getRedis();
  if (!redis) return [];

  const logs = await redis.lrange(LOGS_KEY, 0, limit - 1);
  return (logs ?? []).map(mapLog);
}

export async function getVisitorAnalyticsSummaryRedis() {
  const redis = getRedis();
  if (!redis) {
    return { liveCount: 0, todayPageViews: 0, todayUniqueVisitors: 0 };
  }

  const liveVisitors = await getLiveVisitorsRedis();
  const logs = await getVisitorLogsRedis({ limit: MAX_LOGS });

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const todayLogs = logs.filter(
    (log) => new Date(log.createdAt) >= startOfDay
  );
  const uniqueToday = new Set(todayLogs.map((l) => l.sessionId)).size;

  return {
    liveCount: liveVisitors.length,
    todayPageViews: todayLogs.length,
    todayUniqueVisitors: uniqueToday,
  };
}
