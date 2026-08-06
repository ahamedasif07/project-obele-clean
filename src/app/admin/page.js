"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";

function formatMoney(ore) {
  return `${(ore / 100).toLocaleString("sv-SE")} kr`;
}

function StatusBadge({ status }) {
  const map = {
    paid: ui.badgePaid,
    processing: ui.badgeProcessing,
    shipped: ui.badgeShipped,
    delivered: ui.badgeLive,
    cancelled: ui.badgeCancelled,
  };
  return <span className={`${ui.badge} ${map[status] || ui.badgeProcessing}`}>{status}</span>;
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then(setStats)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout
      title="Översikt"
      subtitle="Välkommen tillbaka — här är butikens status."
    >
      {loading ? (
        <p className={ui.empty}>Laddar…</p>
      ) : (
        <>
          <div className={ui.cardGrid}>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Intäkter (totalt)</p>
              <p className={ui.cardValue}>{formatMoney(stats?.totalRevenue ?? 0)}</p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Denna månad</p>
              <p className={ui.cardValue}>{formatMoney(stats?.monthRevenue ?? 0)}</p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Ordrar</p>
              <p className={ui.cardValue}>{stats?.totalOrders ?? 0}</p>
              <p className={ui.cardHint}>{stats?.pendingOrders ?? 0} att hantera</p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Live på webben</p>
              <p className={ui.cardValue}>{stats?.liveCount ?? 0}</p>
              <p className={ui.cardHint}>
                <Link href="/admin/visitors" className={ui.link}>Visa besökare →</Link>
              </p>
            </div>
            <div className={ui.card}>
              <p className={ui.cardLabel}>Produkter</p>
              <p className={ui.cardValue}>{stats?.activeProducts ?? 0}</p>
              <p className={ui.cardHint}>{stats?.comingSoonProducts ?? 0} coming soon</p>
            </div>
          </div>

          {!stats?.stripeConnected && (
            <div className={`${ui.alert} ${ui.alertInfo}`}>
              Stripe är inte kopplat. Gå till Inställningar för att konfigurera betalningar.
            </div>
          )}

          <div className={ui.panel}>
            <div className={ui.panelHeader}>
              <h2 className={ui.panelTitle}>Senaste ordrar</h2>
              <Link href="/admin/orders" className={ui.link}>Visa alla →</Link>
            </div>
            {stats?.recentOrders?.length ? (
              <table className={ui.table}>
                <thead>
                  <tr>
                    <th>Order</th>
                    <th>Kund</th>
                    <th>Belopp</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <Link href={`/admin/orders/${order.id}`} className={ui.link}>
                          #{order.id}
                        </Link>
                      </td>
                      <td>{order.customerEmail || "—"}</td>
                      <td>{formatMoney(order.totalAmount)}</td>
                      <td><StatusBadge status={order.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <p className={ui.empty}>
                Inga ordrar ännu. De dyker upp här efter första försäljningen.
              </p>
            )}
          </div>
        </>
      )}
    </AdminLayout>
  );
}
