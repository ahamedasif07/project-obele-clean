"use client";

import { useState } from "react";
import { LogOut } from "lucide-react";
import styles from "./AdminLogoutButton.module.css";

export default function AdminLogoutButton({ variant = "sidebar" }) {
  const [loading, setLoading] = useState(false);

  async function handleLogout() {
    if (loading) return;
    setLoading(true);

    try {
      await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      /* still redirect on failure */
    }

    window.location.href = "/admin/login";
  }

  if (variant === "header") {
    return (
      <button
        type="button"
        className={styles.headerBtn}
        onClick={handleLogout}
        disabled={loading}
        aria-label="Logga ut"
      >
        <LogOut size={16} strokeWidth={2.5} />
        {loading ? "Loggar ut…" : "Logga ut"}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={styles.sidebarBtn}
      onClick={handleLogout}
      disabled={loading}
    >
      <LogOut size={16} />
      {loading ? "Loggar ut…" : "Logga ut"}
    </button>
  );
}
