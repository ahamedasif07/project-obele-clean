import { asc, desc, eq } from "drizzle-orm";
import { ensureDb } from "./client";
import { products, foodLegal, orders, businessSettings, storeSettings } from "./schema";
import { PRODUCTS as STATIC_PRODUCTS } from "../products-static";
import { FOOD_LEGAL as STATIC_FOOD } from "../food-legal-static";

function mapProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image,
    price: row.price,
    packaging: row.packaging,
    comingSoon: row.comingSoon,
    active: row.active,
    sortOrder: row.sortOrder,
  };
}

function mapFood(row) {
  if (!row) return null;
  return {
    productId: row.productId,
    name: row.name,
    salesName: row.salesName,
    netQuantity: row.netQuantity,
    labelImage: row.labelImage,
    ingredients: row.ingredients,
    allergens: JSON.parse(row.allergensJson),
    nutrition: JSON.parse(row.nutritionJson),
    storage: row.storage,
    durability: row.durability,
    origin: JSON.parse(row.originJson),
    manufacturer: JSON.parse(row.manufacturerJson),
    instructions: row.instructions,
    warnings: JSON.parse(row.warningsJson),
  };
}

function mapOrder(row) {
  if (!row) return null;
  return {
    id: row.id,
    stripeSessionId: row.stripeSessionId,
    stripePaymentIntent: row.stripePaymentIntent,
    status: row.status,
    customerEmail: row.customerEmail,
    customerPhone: row.customerPhone,
    customerName: row.customerName,
    shipping: JSON.parse(row.shippingJson),
    items: JSON.parse(row.itemsJson),
    totalAmount: row.totalAmount,
    currency: row.currency,
    trackingNumber: row.trackingNumber,
    carrier: row.carrier,
    notes: row.notes,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
  };
}

export async function listProducts({ activeOnly = false } = {}) {
  try {
    const db = await ensureDb();
    const rows = await db.select().from(products).orderBy(asc(products.sortOrder));
    const mapped = rows.map(mapProduct).filter(Boolean);
    if (activeOnly) return mapped.filter((p) => p.active);
    return mapped;
  } catch {
    return Object.values(STATIC_PRODUCTS);
  }
}

export async function getProductById(id) {
  try {
    const db = await ensureDb();
    const [row] = await db.select().from(products).where(eq(products.id, Number(id)));
    return mapProduct(row);
  } catch {
    return STATIC_PRODUCTS[id] ?? null;
  }
}

export async function createProduct(data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  const [row] = await db
    .insert(products)
    .values({
      title: data.title,
      description: data.description ?? "",
      image: data.image ?? "/images/nanaqaisi-product.webp",
      price: data.price ?? 0,
      packaging: data.packaging ?? false,
      comingSoon: data.comingSoon ?? true,
      active: data.active ?? true,
      sortOrder: data.sortOrder ?? 0,
      createdAt: ts,
      updatedAt: ts,
    })
    .returning();
  return mapProduct(row);
}

export async function updateProduct(id, data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  const { id: _id, createdAt: _ca, ...cleanData } = data;
  const [row] = await db
    .update(products)
    .set({ ...cleanData, updatedAt: ts })
    .where(eq(products.id, Number(id)))
    .returning();
  return mapProduct(row);
}

export async function deleteProduct(id) {
  const db = await ensureDb();
  await db.delete(foodLegal).where(eq(foodLegal.productId, Number(id)));
  await db.delete(products).where(eq(products.id, Number(id)));
}

export async function getFoodLegalByProductId(productId) {
  try {
    const db = await ensureDb();
    const [row] = await db
      .select()
      .from(foodLegal)
      .where(eq(foodLegal.productId, Number(productId)));
    return mapFood(row);
  } catch {
    return STATIC_FOOD[productId] ?? null;
  }
}

export async function listFoodLegal() {
  try {
    const db = await ensureDb();
    const rows = await db.select().from(foodLegal);
    return rows.map(mapFood).filter(Boolean);
  } catch {
    return Object.values(STATIC_FOOD);
  }
}

export async function upsertFoodLegal(productId, data) {
  const db = await ensureDb();
  const values = {
    productId: Number(productId),
    name: data.name ?? "",
    salesName: data.salesName ?? "",
    netQuantity: data.netQuantity ?? "",
    labelImage: data.labelImage ?? null,
    ingredients: data.ingredients ?? "",
    allergensJson: typeof data.allergens === "string" ? data.allergens : JSON.stringify(data.allergens ?? {}),
    nutritionJson: typeof data.nutrition === "string" ? data.nutrition : JSON.stringify(data.nutrition ?? {}),
    storage: data.storage ?? "",
    durability: data.durability ?? "",
    originJson: typeof data.origin === "string" ? data.origin : JSON.stringify(data.origin ?? {}),
    manufacturerJson: typeof data.manufacturer === "string" ? data.manufacturer : JSON.stringify(data.manufacturer ?? {}),
    instructions: data.instructions ?? "",
    warningsJson: typeof data.warnings === "string" ? data.warnings : JSON.stringify(data.warnings ?? []),
  };

  const updateValues = { ...values };
  delete updateValues.productId;

  await db.insert(foodLegal).values(values).onConflictDoUpdate({
    target: foodLegal.productId,
    set: updateValues,
  });
  return getFoodLegalByProductId(productId);
}

export async function listOrders() {
  const db = await ensureDb();
  const rows = await db.select().from(orders).orderBy(desc(orders.createdAt));
  return rows.map(mapOrder);
}

export async function getOrderById(id) {
  const db = await ensureDb();
  const [row] = await db.select().from(orders).where(eq(orders.id, Number(id)));
  return mapOrder(row);
}

export async function getOrderByStripeSession(sessionId) {
  const db = await ensureDb();
  const [row] = await db
    .select()
    .from(orders)
    .where(eq(orders.stripeSessionId, sessionId));
  return mapOrder(row);
}

export async function createOrder(data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  const [row] = await db
    .insert(orders)
    .values({
      stripeSessionId: data.stripeSessionId,
      stripePaymentIntent: data.stripePaymentIntent ?? null,
      status: data.status ?? "paid",
      customerEmail: data.customerEmail ?? null,
      customerPhone: data.customerPhone ?? null,
      customerName: data.customerName ?? null,
      shippingJson: JSON.stringify(data.shipping ?? {}),
      itemsJson: JSON.stringify(data.items ?? []),
      totalAmount: data.totalAmount ?? 0,
      currency: data.currency ?? "sek",
      createdAt: ts,
      updatedAt: ts,
    })
    .returning();
  return mapOrder(row);
}

export async function updateOrder(id, data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  const patch = { updatedAt: ts };
  if (data.status !== undefined) patch.status = data.status;
  if (data.trackingNumber !== undefined) patch.trackingNumber = data.trackingNumber;
  if (data.carrier !== undefined) patch.carrier = data.carrier;
  if (data.notes !== undefined) patch.notes = data.notes;
  const [row] = await db.update(orders).set(patch).where(eq(orders.id, Number(id))).returning();
  return mapOrder(row);
}

export async function getBusinessSettings() {
  try {
    const db = await ensureDb();
    const [row] = await db
      .select()
      .from(businessSettings)
      .where(eq(businessSettings.id, 1))
      .limit(1);
    return row ? JSON.parse(row.dataJson) : null;
  } catch {
    const { BUSINESS } = await import("../business-static");
    return BUSINESS;
  }
}

export async function updateBusinessSettings(data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  await db
    .insert(businessSettings)
    .values({ id: 1, dataJson: JSON.stringify(data), updatedAt: ts })
    .onConflictDoUpdate({
      target: businessSettings.id,
      set: { dataJson: JSON.stringify(data), updatedAt: ts },
    });
  return data;
}

export async function getStoreSettings() {
  const db = await ensureDb();
  const [row] = await db.select().from(storeSettings).where(eq(storeSettings.id, 1));
  return row ?? { shopOpen: true, maxQuantity: 10 };
}

export async function updateStoreSettings(data) {
  const db = await ensureDb();
  const ts = new Date().toISOString();
  await db
    .insert(storeSettings)
    .values({
      id: 1,
      shopOpen: data.shopOpen ?? true,
      maxQuantity: data.maxQuantity ?? 10,
      updatedAt: ts,
    })
    .onConflictDoUpdate({
      target: storeSettings.id,
      set: {
        shopOpen: data.shopOpen ?? true,
        maxQuantity: data.maxQuantity ?? 10,
        updatedAt: ts,
      },
    });
  return getStoreSettings();
}

export async function getDashboardStats() {
  const db = await ensureDb();
  const allOrders = await db.select().from(orders);
  const allProducts = await db.select().from(products);
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

  const paidOrders = allOrders.filter((o) => o.status !== "cancelled");
  const revenue = paidOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const weekRevenue = paidOrders
    .filter((o) => new Date(o.createdAt) >= weekAgo)
    .reduce((sum, o) => sum + o.totalAmount, 0);
  const monthRevenue = paidOrders
    .filter((o) => new Date(o.createdAt) >= monthAgo)
    .reduce((sum, o) => sum + o.totalAmount, 0);

  return {
    totalOrders: allOrders.length,
    totalRevenue: revenue,
    weekRevenue,
    monthRevenue,
    pendingOrders: allOrders.filter((o) => o.status === "paid" || o.status === "processing").length,
    activeProducts: allProducts.filter((p) => p.active && !p.comingSoon).length,
    comingSoonProducts: allProducts.filter((p) => p.comingSoon).length,
    recentOrders: allOrders
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
      .map(mapOrder),
  };
}
