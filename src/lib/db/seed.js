import { eq, sql } from "drizzle-orm";
import {
  products,
  foodLegal,
  businessSettings,
  storeSettings,
} from "./schema";
import { BUSINESS } from "../business-static";
import { PRODUCTS } from "../products-static";
import { FOOD_LEGAL } from "../food-legal-static";

// PostgreSQL-compatible CREATE TABLE statements
const CREATE_SQL = `
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '/images/nanaqaisi-product.webp',
  price INTEGER NOT NULL DEFAULT 0,
  packaging BOOLEAN NOT NULL DEFAULT FALSE,
  coming_soon BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS food_legal (
  product_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  sales_name TEXT NOT NULL DEFAULT '',
  net_quantity TEXT NOT NULL DEFAULT '',
  label_image TEXT,
  ingredients TEXT NOT NULL DEFAULT '',
  allergens_json TEXT NOT NULL DEFAULT '{}',
  nutrition_json TEXT NOT NULL DEFAULT '{}',
  storage TEXT NOT NULL DEFAULT '',
  durability TEXT NOT NULL DEFAULT '',
  origin_json TEXT NOT NULL DEFAULT '{}',
  manufacturer_json TEXT NOT NULL DEFAULT '{}',
  instructions TEXT NOT NULL DEFAULT '',
  warnings_json TEXT NOT NULL DEFAULT '[]'
);

CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  stripe_session_id TEXT NOT NULL UNIQUE,
  stripe_payment_intent TEXT,
  status TEXT NOT NULL DEFAULT 'paid',
  customer_email TEXT,
  customer_phone TEXT,
  customer_name TEXT,
  shipping_json TEXT NOT NULL DEFAULT '{}',
  items_json TEXT NOT NULL DEFAULT '[]',
  total_amount INTEGER NOT NULL DEFAULT 0,
  currency TEXT NOT NULL DEFAULT 'sek',
  tracking_number TEXT,
  carrier TEXT,
  notes TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS business_settings (
  id INTEGER PRIMARY KEY,
  data_json TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS store_settings (
  id INTEGER PRIMARY KEY,
  shop_open BOOLEAN NOT NULL DEFAULT TRUE,
  max_quantity INTEGER NOT NULL DEFAULT 10,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS visitor_sessions (
  session_id TEXT PRIMARY KEY,
  ip TEXT,
  country TEXT,
  region TEXT,
  city TEXT,
  user_agent TEXT,
  current_page TEXT,
  referrer TEXT,
  first_seen_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS visitor_logs (
  id SERIAL PRIMARY KEY,
  session_id TEXT NOT NULL,
  ip TEXT,
  country TEXT,
  region TEXT,
  city TEXT,
  user_agent TEXT,
  page TEXT NOT NULL,
  referrer TEXT,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_visitor_sessions_last_seen ON visitor_sessions(last_seen_at);
CREATE INDEX IF NOT EXISTS idx_visitor_logs_created_at ON visitor_logs(created_at);
`;

function now() {
  return new Date().toISOString();
}

export async function runMigrationsAndSeed(database) {
  // Execute each statement individually (PostgreSQL requires this)
  const statements = CREATE_SQL.split(";")
    .map((s) => s.trim())
    .filter(Boolean);

  for (const statement of statements) {
    await database.execute(sql.raw(statement));
  }

  const existingProducts = await database.select().from(products).limit(1);
  if (existingProducts.length === 0) {
    const ts = now();
    for (const product of Object.values(PRODUCTS)) {
      await database.insert(products).values({
        title: product.title,
        description: product.description,
        image: product.image,
        price: product.price,
        packaging: product.packaging ?? false,
        comingSoon: product.comingSoon ?? false,
        active: true,
        sortOrder: product.id,
        createdAt: ts,
        updatedAt: ts,
      });

      const food = FOOD_LEGAL[product.id];
      if (food) {
        await database.insert(foodLegal).values({
          productId: product.id,
          name: food.name,
          salesName: food.salesName,
          netQuantity: food.netQuantity,
          labelImage: food.labelImage ?? null,
          ingredients: food.ingredients,
          allergensJson: JSON.stringify(food.allergens),
          nutritionJson: JSON.stringify(food.nutrition),
          storage: food.storage,
          durability: food.durability,
          originJson: JSON.stringify(food.origin),
          manufacturerJson: JSON.stringify(food.manufacturer),
          instructions: food.instructions,
          warningsJson: JSON.stringify(food.warnings),
        });
      }
    }
  }

  const existingBusiness = await database
    .select()
    .from(businessSettings)
    .where(eq(businessSettings.id, 1))
    .limit(1);

  if (existingBusiness.length === 0) {
    await database.insert(businessSettings).values({
      id: 1,
      dataJson: JSON.stringify(BUSINESS),
      updatedAt: now(),
    });
  }

  const existingStore = await database
    .select()
    .from(storeSettings)
    .where(eq(storeSettings.id, 1))
    .limit(1);

  if (existingStore.length === 0) {
    await database.insert(storeSettings).values({
      id: 1,
      shopOpen: true,
      maxQuantity: 10,
      updatedAt: now(),
    });
  }
}
