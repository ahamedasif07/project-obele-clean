"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const SESSION_KEY = "obele_visitor_session";
const PING_INTERVAL_MS = 30_000;

function getSessionId() {
  if (typeof window === "undefined") return null;
  let id = sessionStorage.getItem(SESSION_KEY);
  if (!id) {
    if (typeof crypto !== 'undefined' && crypto.randomUUID) {
      id = crypto.randomUUID();
    } else {
      id = "session_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
    }
    sessionStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

export default function VisitorTracker() {
  const pathname = usePathname();
  const lastPage = useRef("");

  useEffect(() => {
    if (pathname.startsWith("/admin")) return undefined;

    const sessionId = getSessionId();
    if (!sessionId) return undefined;

    async function ping() {
      const page = `${pathname}${window.location.search || ""}`;
      if (page === lastPage.current && document.visibilityState === "hidden") return;
      lastPage.current = page;

      try {
        await fetch("/api/analytics/ping", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            page,
            referrer: document.referrer || null,
          }),
          keepalive: true,
        });
      } catch {
        /* ignore tracking errors */
      }
    }

    ping();
    const interval = setInterval(ping, PING_INTERVAL_MS);

    function onVisible() {
      if (document.visibilityState === "visible") ping();
    }

    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [pathname]);

  return null;
}
