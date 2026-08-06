"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminLayout from "@/components/admin/AdminLayout";
import ProductForm from "@/components/admin/ProductForm";

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave(data) {
    setSaving(true);
    setError("");
    const res = await fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data.product),
    });
    if (!res.ok) {
      setError("Kunde inte skapa produkten");
      setSaving(false);
      return;
    }
    const product = await res.json();
    if (data.food) {
      await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ food: data.food }),
      });
    }
    router.push(`/admin/products/${product.id}`);
  }

  return (
    <AdminLayout title="Ny produkt" subtitle="Lägg till en ny produkt i sortimentet.">
      <ProductForm onSave={handleSave} saving={saving} error={error} />
    </AdminLayout>
  );
}
