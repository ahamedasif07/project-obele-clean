import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { runMigrationsAndSeed } from "./seed";

let db = null;
let initPromise = null;

export function getDb() {
  if (!db) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) {
      throw new Error(
        "DATABASE_URL environment variable is not set. " +
        "Add your Neon PostgreSQL connection string to .env.local (locally) " +
        "and to Vercel Environment Variables (on production)."
      );
    }
    const sql = neon(connectionString);
    db = drizzle(sql, { schema });
  }
  return db;
}

export async function ensureDb() {
  if (!initPromise) {
    initPromise = runMigrationsAndSeed(getDb());
  }
  await initPromise;
  return getDb();
}
