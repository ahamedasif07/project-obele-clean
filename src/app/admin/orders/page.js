"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";

function formatMoney(ore) {
  return `${(ore / 100).toLocaleString("sv-SE")} kr`;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState("");

  function loadOrders() {
    setLoading(true);
    fetch("/api/admin/orders")
      .then((r) => r.json())
      .then(setOrders)
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function syncStripe() {
    setSyncing(true);
    setMessage("");
    const res = await fetch("/api/admin/stripe/sync", { method: "POST" });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setMessage(`Synkade ${data.synced} nya ordrar från Stripe.`);
      loadOrders();
    } else {
      setMessage(data.error || "Synk misslyckades");
    }
    setSyncing(false);
  }

  return (
    <AdminLayout title="Ordrar" subtitle="Se och hantera kundbeställningar.">
      <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1rem" }}>
        <button type="button" className={`${ui.btn} ${ui.btnSecondary}`} onClick={syncStripe} disabled={syncing}>
          {syncing ? "Synkar…" : "Synka från Stripe"}
        </button>
      </div>

      {message && <div className={`${ui.alert} ${ui.alertInfo}`}>{message}</div>}

      <div className={ui.panel}>
        {loading ? (
          <p className={ui.empty}>Laddar ordrar…</p>
        ) : orders.length === 0 ? (
          <p className={ui.empty}>
            Inga ordrar ännu. Klicka &quot;Synka från Stripe&quot; om du redan har betalningar.
          </p>
        ) : (
          <table className={ui.table}>
            <thead>
              <tr>
                <th>Order</th>
                <th>Datum</th>
                <th>Kund</th>
                <th>Belopp</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{new Date(order.createdAt).toLocaleDateString("sv-SE")}</td>
                  <td>{order.customerEmail || "—"}</td>
                  <td>{formatMoney(order.totalAmount)}</td>
                  <td>{order.status}</td>
                  <td>
                    <Link href={`/admin/orders/${order.id}`} className={ui.link}>
                      Visa →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminLayout>
  );
}
