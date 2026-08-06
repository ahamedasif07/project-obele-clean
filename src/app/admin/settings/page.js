"use client";

import { useEffect, useState } from "react";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";

export default function AdminSettingsPage() {
  const [business, setBusiness] = useState(null);
  const [store, setStore] = useState({ shopOpen: true, maxQuantity: 10 });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((data) => {
        setBusiness(data.business);
        setStore(data.store);
      });
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ business, store }),
    });
    setMessage(res.ok ? "Inställningar sparade." : "Kunde inte spara.");
    setSaving(false);
  }

  if (!business) {
    return (
      <AdminLayout title="Inställningar">
        <p className={ui.empty}>Laddar…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout title="Inställningar" subtitle="Företagsinfo, butik och betalningar.">
      {message && <div className={`${ui.alert} ${ui.alertSuccess}`}>{message}</div>}

      <div className={`${ui.panel} ${ui.alertInfo}`} style={{ padding: "1rem 1.25rem", marginBottom: "1rem" }}>
        <strong>Stripe webhook-URL:</strong> <code>/api/webhooks/stripe</code>
        <br />
        Event: <code>checkout.session.completed</code>
      </div>

      <form onSubmit={handleSave}>
        <div className={ui.panel} style={{ padding: "1.25rem", marginBottom: "1rem" }}>
          <h3 className={ui.panelTitle} style={{ marginBottom: "1rem" }}>Butik</h3>
          <label className={ui.checkboxRow} style={{ marginBottom: "1rem" }}>
            <input
              type="checkbox"
              checked={store.shopOpen}
              onChange={(e) => setStore((s) => ({ ...s, shopOpen: e.target.checked }))}
            />
            Butiken är öppen för köp
          </label>
          <div className={ui.field}>
            <label htmlFor="maxQty">Max antal per produkt i kundvagn</label>
            <input
              id="maxQty"
              type="number"
              min="1"
              value={store.maxQuantity}
              onChange={(e) => setStore((s) => ({ ...s, maxQuantity: Number(e.target.value) }))}
            />
          </div>
        </div>

        <div className={ui.panel} style={{ padding: "1.25rem", marginBottom: "1rem" }}>
          <h3 className={ui.panelTitle} style={{ marginBottom: "1rem" }}>Företag</h3>
          <div className={ui.formGrid}>
            <div className={ui.field}>
              <label htmlFor="legalName">Företagsnamn</label>
              <input
                id="legalName"
                value={business.legalName}
                onChange={(e) => setBusiness((b) => ({ ...b, legalName: e.target.value }))}
              />
            </div>
            <div className={ui.formRow}>
              <div className={ui.field}>
                <label htmlFor="orgNumber">Org.nr</label>
                <input
                  id="orgNumber"
                  value={business.orgNumber}
                  onChange={(e) => setBusiness((b) => ({ ...b, orgNumber: e.target.value }))}
                />
              </div>
              <div className={ui.field}>
                <label htmlFor="email">E-post</label>
                <input
                  id="email"
                  value={business.email}
                  onChange={(e) => setBusiness((b) => ({ ...b, email: e.target.value }))}
                />
              </div>
            </div>
            <div className={ui.formRow}>
              <div className={ui.field}>
                <label htmlFor="street">Gatuadress</label>
                <input
                  id="street"
                  value={business.address?.street || ""}
                  onChange={(e) =>
                    setBusiness((b) => ({
                      ...b,
                      address: { ...b.address, street: e.target.value },
                    }))
                  }
                />
              </div>
              <div className={ui.field}>
                <label htmlFor="city">Postnummer & ort</label>
                <input
                  id="city"
                  value={`${business.address?.postalCode || ""} ${business.address?.city || ""}`}
                  onChange={(e) => {
                    const [postalCode, ...rest] = e.target.value.split(" ");
                    setBusiness((b) => ({
                      ...b,
                      address: {
                        ...b.address,
                        postalCode: postalCode || "",
                        city: rest.join(" ") || "",
                      },
                    }));
                  }}
                />
              </div>
            </div>
            <div className={ui.field}>
              <label htmlFor="phone">Telefon</label>
              <input
                id="phone"
                value={business.phone || ""}
                onChange={(e) => setBusiness((b) => ({ ...b, phone: e.target.value || null }))}
              />
            </div>
          </div>
        </div>

        <button type="submit" className={`${ui.btn} ${ui.btnPrimary}`} disabled={saving}>
          {saving ? "Sparar…" : "Spara inställningar"}
        </button>
      </form>
    </AdminLayout>
  );
}
