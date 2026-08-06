"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import ProductForm from "@/components/admin/ProductForm";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const [initial, setInitial] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/admin/products/${id}`)
      .then((r) => r.json())
      .then(setInitial)
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSave(data) {
    setSaving(true);
    setError("");
    const res = await fetch(`/api/admin/products/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data.product, food: data.food }),
    });
    if (!res.ok) {
      setError("Kunde inte spara");
      setSaving(false);
      return;
    }
    setSaving(false);
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm("Ta bort produkten permanent?")) return;
    await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    router.push("/admin/products");
  }

  if (loading) {
    return (
      <AdminLayout title="Redigera produkt">
        <p>Laddar…</p>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout
      title={initial?.product?.title || "Redigera produkt"}
      subtitle="Uppdatera produktinfo och livsmedelsuppgifter."
    >
      <ProductForm
        initial={initial}
        onSave={handleSave}
        onDelete={handleDelete}
        saving={saving}
        error={error}
      />
    </AdminLayout>
  );
}
