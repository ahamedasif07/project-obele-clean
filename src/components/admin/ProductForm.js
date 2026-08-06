"use client";

import { useState } from "react";
import ui from "./AdminUI.module.css";

const defaultFood = {
  salesName: "",
  netQuantity: "",
  labelImage: "",
  ingredients: "",
  storage: "",
  durability: "",
  instructions: "",
  allergens: { statement: "" },
  nutrition: {
    disclaimer: "",
    per100g: {
      energyKj: 0,
      energyKcal: 0,
      fat: 0,
      saturatedFat: 0,
      carbohydrates: 0,
      sugars: 0,
      fiber: 0,
      protein: 0,
      salt: 0,
    },
  },
};

export default function ProductForm({ initial, onSave, onDelete, saving, error }) {
  const [tab, setTab] = useState("product");
  const [product, setProduct] = useState(
    initial?.product ?? {
      title: "",
      description: "",
      image: "/images/nanaqaisi-product.webp",
      price: 79,
      packaging: true,
      comingSoon: true,
      active: true,
    }
  );
  const [food, setFood] = useState(initial?.food ?? defaultFood);

  function updateProduct(key, value) {
    setProduct((p) => ({ ...p, [key]: value }));
  }

  function updateFood(key, value) {
    setFood((f) => ({ ...f, [key]: value }));
  }

  function updateNutrition(key, value) {
    setFood((f) => ({
      ...f,
      nutrition: {
        ...f.nutrition,
        per100g: { ...f.nutrition?.per100g, [key]: Number(value) || 0 },
      },
    }));
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave({ product, food: { ...food, name: product.title } });
      }}
    >
      {error && <div className={`${ui.alert} ${ui.alertError}`}>{error}</div>}

      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
        <button
          type="button"
          className={`${ui.btn} ${tab === "product" ? ui.btnPrimary : ui.btnSecondary}`}
          onClick={() => setTab("product")}
        >
          Produkt
        </button>
        <button
          type="button"
          className={`${ui.btn} ${tab === "food" ? ui.btnPrimary : ui.btnSecondary}`}
          onClick={() => setTab("food")}
        >
          Livsmedelsinfo
        </button>
      </div>

      <div className={ui.panel} style={{ padding: "1.25rem" }}>
        {tab === "product" ? (
          <div className={ui.formGrid}>
            <div className={ui.field}>
              <label htmlFor="title">Produktnamn</label>
              <input id="title" value={product.title} onChange={(e) => updateProduct("title", e.target.value)} required />
            </div>
            <div className={ui.field}>
              <label htmlFor="description">Beskrivning</label>
              <textarea id="description" value={product.description} onChange={(e) => updateProduct("description", e.target.value)} />
            </div>
            <div className={ui.formRow}>
              <div className={ui.field}>
                <label htmlFor="price">Pris (kr, inkl. moms)</label>
                <input id="price" type="number" min="0" value={product.price} onChange={(e) => updateProduct("price", Number(e.target.value))} />
              </div>
              <div className={ui.field}>
                <label htmlFor="image">Bild-URL</label>
                <input id="image" value={product.image} onChange={(e) => updateProduct("image", e.target.value)} />
              </div>
            </div>
            <label className={ui.checkboxRow}>
              <input type="checkbox" checked={product.comingSoon} onChange={(e) => updateProduct("comingSoon", e.target.checked)} />
              Coming Soon (ej köpbar)
            </label>
            <label className={ui.checkboxRow}>
              <input type="checkbox" checked={product.active} onChange={(e) => updateProduct("active", e.target.checked)} />
              Aktiv (synlig i shop)
            </label>
            <label className={ui.checkboxRow}>
              <input type="checkbox" checked={product.packaging} onChange={(e) => updateProduct("packaging", e.target.checked)} />
              3D-förpackningsvy
            </label>
          </div>
        ) : (
          <div className={ui.formGrid}>
            <div className={ui.formRow}>
              <div className={ui.field}>
                <label htmlFor="salesName">Försäljningsbenämning</label>
                <input id="salesName" value={food.salesName || ""} onChange={(e) => updateFood("salesName", e.target.value)} />
              </div>
              <div className={ui.field}>
                <label htmlFor="netQuantity">Nettovikt</label>
                <input id="netQuantity" value={food.netQuantity || ""} onChange={(e) => updateFood("netQuantity", e.target.value)} />
              </div>
            </div>
            <div className={ui.field}>
              <label htmlFor="ingredients">Ingredienser</label>
              <textarea id="ingredients" value={food.ingredients || ""} onChange={(e) => updateFood("ingredients", e.target.value)} />
            </div>
            <div className={ui.field}>
              <label htmlFor="storage">Förvaring</label>
              <input id="storage" value={food.storage || ""} onChange={(e) => updateFood("storage", e.target.value)} />
            </div>
            <div className={ui.field}>
              <label htmlFor="labelImage">Etikett-bild URL</label>
              <input id="labelImage" value={food.labelImage || ""} onChange={(e) => updateFood("labelImage", e.target.value)} />
            </div>
            <p style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--color-text-muted)" }}>
              Näringsvärden per 100 g
            </p>
            <div className={ui.formRow}>
              {["energyKcal", "fat", "carbohydrates", "sugars", "protein", "salt"].map((key) => (
                <div className={ui.field} key={key}>
                  <label htmlFor={key}>{key}</label>
                  <input
                    id={key}
                    type="number"
                    step="0.01"
                    value={food.nutrition?.per100g?.[key] ?? 0}
                    onChange={(e) => updateNutrition(key, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div style={{ display: "flex", gap: "0.75rem", marginTop: "1rem", flexWrap: "wrap" }}>
        <button type="submit" className={`${ui.btn} ${ui.btnPrimary}`} disabled={saving}>
          {saving ? "Sparar…" : "Spara ändringar"}
        </button>
        {onDelete && (
          <button type="button" className={`${ui.btn} ${ui.btnDanger}`} onClick={onDelete}>
            Ta bort produkt
          </button>
        )}
      </div>
    </form>
  );
}
