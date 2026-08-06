import { head, put } from "@vercel/blob";

const BLOB_PATH = "analytics/visitors.json";
const LIVE_WINDOW_MS = 90 * 1000;
const MAX_LOGS = 500;

function emptyState() {
  return { sessions: {}, logs: [] };
}

export function isBlobAnalyticsAvailable() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function loadState() {
  try {
    const meta = await head(BLOB_PATH);
    const res = await fetch(meta.url, {
      headers: {
        Authorization: `Bearer ${process.env.BLOB_READ_WRITE_TOKEN}`,
      },
      cache: "no-store",
    });
    if (!res.ok) return emptyState();
    return await res.json();
  } catch {
    return emptyState();
  }
}

async function saveState(state) {
  await put(BLOB_PATH, JSON.stringify(state), {
    access: "private",
    allowOverwrite: true,
    contentType: "application/json",
  });
}

function pruneSessions(sessions) {
  const cutoff = Date.now() - LIVE_WINDOW_MS;
  const next = { ...sessions };
  for (const [id, session] of Object.entries(next)) {
    if (new Date(session.lastSeenAt).getTime() < cutoff) {
      delete next[id];
    }
  }
  return next;
}

export async function recordVisitorVisitBlob(data) {
  const state = await loadState();
  const ts = new Date().toISOString();
  const existing = state.sessions[data.sessionId];

  state.sessions[data.sessionId] = {
    sessionId: data.sessionId,
    ip: data.ip ?? null,
    country: data.country ?? null,
    region: data.region ?? null,
    city: data.city ?? null,
    userAgent: data.userAgent ?? null,
    currentPage: data.page ?? null,
    referrer: data.referrer ?? null,
    firstSeenAt: existing?.firstSeenAt ?? ts,
    lastSeenAt: ts,
  };

  state.logs.unshift({
    id: `${data.sessionId}-${Date.now()}`,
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

  state.logs = state.logs.slice(0, MAX_LOGS);
  state.sessions = pruneSessions(state.sessions);
  await saveState(state);
}

export async function getLiveVisitorsBlob() {
  const state = await loadState();
  const sessions = pruneSessions(state.sessions);
  return Object.values(sessions).sort(
    (a, b) => new Date(b.lastSeenAt) - new Date(a.lastSeenAt)
  );
}

export async function getVisitorLogsBlob({ limit = 100 } = {}) {
  const state = await loadState();
  return state.logs.slice(0, limit);
}

export async function getVisitorAnalyticsSummaryBlob() {
  const state = await loadState();
  const sessions = pruneSessions(state.sessions);
  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const todayLogs = state.logs.filter(
    (log) => new Date(log.createdAt) >= startOfDay
  );
  const uniqueToday = new Set(todayLogs.map((l) => l.sessionId)).size;

  return {
    liveCount: Object.keys(sessions).length,
    todayPageViews: todayLogs.length,
    todayUniqueVisitors: uniqueToday,
  };
}
