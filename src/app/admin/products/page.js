"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";
import AdminLayout from "@/components/admin/AdminLayout";
import ui from "@/components/admin/AdminUI.module.css";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/admin/products")
      .then((r) => r.json())
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <AdminLayout title="Produkter" subtitle="Hantera sortiment, priser och tillgänglighet.">
      <div className={ui.panelHeader} style={{ marginBottom: "1rem", background: "#fff", borderRadius: "var(--radius-md)", border: "1px solid var(--color-border-light)" }}>
        <span />
        <Link href="/admin/products/new" className={`${ui.btn} ${ui.btnPrimary}`}>
          <Plus size={16} />
          Ny produkt
        </Link>
      </div>

      <div className={ui.panel}>
        {loading ? (
          <p className={ui.empty}>Laddar produkter…</p>
        ) : products.length === 0 ? (
          <p className={ui.empty}>Inga produkter ännu. Skapa din första produkt.</p>
        ) : (
          <table className={ui.table}>
            <thead>
              <tr>
                <th>Produkt</th>
                <th>Pris</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
                      <Image
                        src={product.image}
                        alt={product.title}
                        width={44}
                        height={44}
                        style={{ borderRadius: 8, objectFit: "cover" }}
                      />
                      <div>
                        <strong>{product.title}</strong>
                        {!product.active && (
                          <div style={{ fontSize: "0.75rem", color: "#999" }}>Inaktiv</div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td>{product.price} kr</td>
                  <td>
                    {product.comingSoon ? (
                      <span className={`${ui.badge} ${ui.badgeSoon}`}>Coming Soon</span>
                    ) : (
                      <span className={`${ui.badge} ${ui.badgeLive}`}>Till salu</span>
                    )}
                  </td>
                  <td>
                    <Link href={`/admin/products/${product.id}`} className={ui.link}>
                      Redigera →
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
