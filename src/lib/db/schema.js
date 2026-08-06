import { pgTable, text, integer, boolean, serial } from "drizzle-orm/pg-core";

export const products = pgTable("products", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  description: text("description").notNull().default(""),
  image: text("image").notNull().default("/images/nanaqaisi-product.webp"),
  price: integer("price").notNull().default(0),
  packaging: boolean("packaging").notNull().default(false),
  comingSoon: boolean("coming_soon").notNull().default(false),
  active: boolean("active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const foodLegal = pgTable("food_legal", {
  productId: integer("product_id").primaryKey(),
  name: text("name").notNull(),
  salesName: text("sales_name").notNull().default(""),
  netQuantity: text("net_quantity").notNull().default(""),
  labelImage: text("label_image"),
  ingredients: text("ingredients").notNull().default(""),
  allergensJson: text("allergens_json").notNull().default("{}"),
  nutritionJson: text("nutrition_json").notNull().default("{}"),
  storage: text("storage").notNull().default(""),
  durability: text("durability").notNull().default(""),
  originJson: text("origin_json").notNull().default("{}"),
  manufacturerJson: text("manufacturer_json").notNull().default("{}"),
  instructions: text("instructions").notNull().default(""),
  warningsJson: text("warnings_json").notNull().default("[]"),
});

export const orders = pgTable("orders", {
  id: serial("id").primaryKey(),
  stripeSessionId: text("stripe_session_id").notNull().unique(),
  stripePaymentIntent: text("stripe_payment_intent"),
  status: text("status").notNull().default("paid"),
  customerEmail: text("customer_email"),
  customerPhone: text("customer_phone"),
  customerName: text("customer_name"),
  shippingJson: text("shipping_json").notNull().default("{}"),
  itemsJson: text("items_json").notNull().default("[]"),
  totalAmount: integer("total_amount").notNull().default(0),
  currency: text("currency").notNull().default("sek"),
  trackingNumber: text("tracking_number"),
  carrier: text("carrier"),
  notes: text("notes"),
  createdAt: text("created_at").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const businessSettings = pgTable("business_settings", {
  id: integer("id").primaryKey(),
  dataJson: text("data_json").notNull(),
  updatedAt: text("updated_at").notNull(),
});

export const storeSettings = pgTable("store_settings", {
  id: integer("id").primaryKey(),
  shopOpen: boolean("shop_open").notNull().default(true),
  maxQuantity: integer("max_quantity").notNull().default(10),
  updatedAt: text("updated_at").notNull(),
});

export const visitorSessions = pgTable("visitor_sessions", {
  sessionId: text("session_id").primaryKey(),
  ip: text("ip"),
  country: text("country"),
  region: text("region"),
  city: text("city"),
  userAgent: text("user_agent"),
  currentPage: text("current_page"),
  referrer: text("referrer"),
  firstSeenAt: text("first_seen_at").notNull(),
  lastSeenAt: text("last_seen_at").notNull(),
});

export const visitorLogs = pgTable("visitor_logs", {
  id: serial("id").primaryKey(),
  sessionId: text("session_id").notNull(),
  ip: text("ip"),
  country: text("country"),
  region: text("region"),
  city: text("city"),
  userAgent: text("user_agent"),
  page: text("page").notNull(),
  referrer: text("referrer"),
  createdAt: text("created_at").notNull(),
});
