"use client";

import { useCallback, useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";
import styles from "./visitors.module.css";

function formatDate(iso) {
  return new Date(iso).toLocaleString("sv-SE", {
    dateStyle: "short",
    timeStyle: "medium",
  });
}

function formatLocation(row) {
  const parts = [row.city, row.region, row.country].filter(Boolean);
  return parts.length ? parts.join(", ") : "—";
}

function shortAgent(ua) {
  if (!ua) return "—";
  if (ua.includes("Chrome")) return "Chrome";
  if (ua.includes("Safari")) return "Safari";
  if (ua.includes("Firefox")) return "Firefox";
  if (ua.includes("Edge")) return "Edge";
  return ua.slice(0, 40) + (ua.length > 40 ? "…" : "");
}

export default function AdminVisitorsPage() {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState("live");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const res = await fetch("/api/admin/analytics");
    if (res.ok) {
      setData(await res.json());
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 10_000);
    return () => clearInterval(interval);
  }, [load]);

  const logs =
    tab === "today"
      ? (data?.recentLogs ?? []).filter((log) => {
          const start = new Date();
          start.setHours(0, 0, 0, 0);
          return new Date(log.createdAt) >= start;
        })
      : data?.recentLogs ?? [];

  return (
    <AdminLayout
      title="Besökare"
      subtitle="Se vem som är live på webbplatsen och bläddra i besöksloggen."
    >
      {data?.storage === "unavailable" && (
        <div className={`${ui.alert} ${ui.alertError}`}>
          Besöksstatistik saknar lagring på Vercel. Koppla Blob eller Redis i Vercel
          Storage och deploya igen.
        </div>
      )}

      {loading && !data ? (
        <p className={ui.empty}>Laddar…</p>
      ) : (
        <>
          <div className={ui.cardGrid}>
            <div className={`${ui.card} ${styles.liveCard}`}>
              <p className={ui.cardLabel}>
                <span className={styles.liveDot} aria-hidden="true" />
                Live just nu
              </p>
              <p className={ui.cardValue}>{data?.liveCount ?? 0}</p>
              <p className={ui.cardHint}>Uppdateras var 10:e sekund</p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Unika idag</p>
              <p className={ui.cardValue}>{data?.todayUniqueVisitors ?? 0}</p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Sidvisningar idag</p>
              <p className={ui.cardValue}>{data?.todayPageViews ?? 0}</p>
            </div>
          </div>

          <div className={styles.tabs}>
            <button
              type="button"
              className={`${ui.btn} ${tab === "live" ? ui.btnPrimary : ui.btnSecondary}`}
              onClick={() => setTab("live")}
            >
              Live ({data?.liveCount ?? 0})
            </button>
            <button
              type="button"
              className={`${ui.btn} ${tab === "today" ? ui.btnPrimary : ui.btnSecondary}`}
              onClick={() => setTab("today")}
            >
              Idag
            </button>
            <button
              type="button"
              className={`${ui.btn} ${tab === "all" ? ui.btnPrimary : ui.btnSecondary}`}
              onClick={() => setTab("all")}
            >
              Senaste loggar
            </button>
          </div>

          {tab === "live" ? (
            <div className={ui.panel}>
              {(data?.liveVisitors ?? []).length === 0 ? (
                <p className={ui.empty}>Ingen live just nu — dela länken till webbshoppen!</p>
              ) : (
                <table className={ui.table}>
                  <thead>
                    <tr>
                      <th>Senast aktiv</th>
                      <th>IP</th>
                      <th>Plats</th>
                      <th>Sida</th>
                      <th>Webbläsare</th>
                      <th>Första besök</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.liveVisitors.map((v) => (
                      <tr key={v.sessionId}>
                        <td>{formatDate(v.lastSeenAt)}</td>
                        <td><span className={styles.ipCode}>{v.ip || "—"}</span></td>
                        <td>{formatLocation(v)}</td>
                        <td>{v.currentPage || "—"}</td>
                        <td>{shortAgent(v.userAgent)}</td>
                        <td>{formatDate(v.firstSeenAt)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div className={ui.panel}>
              {logs.length === 0 ? (
                <p className={ui.empty}>Inga besök loggade ännu.</p>
              ) : (
                <table className={ui.table}>
                  <thead>
                    <tr>
                      <th>Datum & tid</th>
                      <th>IP</th>
                      <th>Plats</th>
                      <th>Sida</th>
                      <th>Referrer</th>
                      <th>Webbläsare</th>
                    </tr>
                  </thead>
                  <tbody>
                    {logs.map((log) => (
                      <tr key={log.id}>
                        <td>{formatDate(log.createdAt)}</td>
                        <td><span className={styles.ipCode}>{log.ip || "—"}</span></td>
                        <td>{formatLocation(log)}</td>
                        <td>{log.page}</td>
                        <td className={styles.referrer}>
                          {log.referrer ? (
                            <span title={log.referrer}>
                              {log.referrer.length > 40
                                ? `${log.referrer.slice(0, 40)}…`
                                : log.referrer}
                            </span>
                          ) : (
                            "Direkt"
                          )}
                        </td>
                        <td>{shortAgent(log.userAgent)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </>
      )}
    </AdminLayout>
  );
}
