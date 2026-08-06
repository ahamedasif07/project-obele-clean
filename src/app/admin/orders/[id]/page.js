"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";

function formatMoney(ore) {
  return `${(ore / 100).toLocaleString("sv-SE")} kr`;
}

export default function AdminOrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [status, setStatus] = useState("paid");
  const [trackingNumber, setTrackingNumber] = useState("");
  const [carrier, setCarrier] = useState("");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch(`/api/admin/orders/${id}`)
      .then((r) => r.json())
      .then((data) => {
        setOrder(data);
        setStatus(data.status);
        setTrackingNumber(data.trackingNumber || "");
        setCarrier(data.carrier || "");
        setNotes(data.notes || "");
      });
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status, trackingNumber, carrier, notes }),
    });
    if (res.ok) {
      const updated = await res.json();
      setOrder(updated);
      setMessage("Order uppdaterad.");
    }
    setSaving(false);
  }

  if (!order) {
    return (
      <AdminLayout title="Order">
        <p className={ui.empty}>Laddar…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title={`Order #${order.id}`} subtitle={order.customerEmail || "Ingen e-post"}>
      {message && <div className={`${ui.alert} ${ui.alertSuccess}`}>{message}</div>}

      <div className={ui.cardGrid}>
        <div className={ui.card}>
          <p className={ui.cardLabel}>Belopp</p>
          <p className={ui.cardValue}>{formatMoney(order.totalAmount)}</p>
        </div>
        <div className={ui.card}>
          <p className={ui.cardLabel}>Status</p>
          <p className={ui.cardValue} style={{ fontSize: "1.1rem" }}>{order.status}</p>
        </div>
        <div className={ui.card}>
          <p className={ui.cardLabel}>Stripe session</p>
          <p className={ui.cardHint} style={{ wordBreak: "break-all" }}>{order.stripeSessionId}</p>
        </div>
      </div>

      <div className={ui.panel} style={{ padding: "1.25rem", marginBottom: "1rem" }}>
        <h3 className={ui.panelTitle} style={{ marginBottom: "0.75rem" }}>Kund & leverans</h3>
        <p><strong>Namn:</strong> {order.customerName || "—"}</p>
        <p><strong>E-post:</strong> {order.customerEmail || "—"}</p>
        <p><strong>Telefon:</strong> {order.customerPhone || "—"}</p>
        {order.shipping?.address && (
          <p style={{ marginTop: "0.5rem" }}>
            <strong>Adress:</strong><br />
            {order.shipping.address.line1}<br />
            {order.shipping.address.postal_code} {order.shipping.address.city}<br />
            {order.shipping.address.country}
          </p>
        )}
      </div>

      <div className={ui.panel} style={{ padding: "1.25rem", marginBottom: "1rem" }}>
        <h3 className={ui.panelTitle} style={{ marginBottom: "0.75rem" }}>Produkter</h3>
        <ul>
          {(order.items || []).map((item, i) => (
            <li key={i}>
              {item.title} × {item.quantity} — {formatMoney(item.amount || 0)}
            </li>
          ))}
        </ul>
      </div>

      <form onSubmit={handleSave} className={ui.panel} style={{ padding: "1.25rem" }}>
        <h3 className={ui.panelTitle} style={{ marginBottom: "1rem" }}>Uppdatera order</h3>
        <div className={ui.formGrid}>
          <div className={ui.field}>
            <label htmlFor="status">Status</label>
            <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
              <option value="paid">Betald</option>
              <option value="processing">Behandlas</option>
              <option value="shipped">Skickad</option>
              <option value="delivered">Levererad</option>
              <option value="cancelled">Avbruten</option>
            </select>
          </div>
          <div className={ui.formRow}>
            <div className={ui.field}>
              <label htmlFor="carrier">Fraktbolag</label>
              <input id="carrier" value={carrier} onChange={(e) => setCarrier(e.target.value)} />
            </div>
            <div className={ui.field}>
              <label htmlFor="tracking">Spårningsnummer</label>
              <input id="tracking" value={trackingNumber} onChange={(e) => setTrackingNumber(e.target.value)} />
            </div>
          </div>
          <div className={ui.field}>
            <label htmlFor="notes">Anteckningar</label>
            <textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
        </div>
        <button type="submit" className={`${ui.btn} ${ui.btnPrimary}`} disabled={saving} style={{ marginTop: "1rem" }}>
          {saving ? "Sparar…" : "Spara"}
        </button>
      </form>
    </AdminLayout>
  );
}
