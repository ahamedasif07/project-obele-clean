import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";
import { runMigrationsAndSeed } from "./seed";

let db = null;
let initPromise = null;

function getDatabaseUrl() {
  if (process.env.TURSO_DATABASE_URL) {
    return {
      url: process.env.TURSO_DATABASE_URL,
      authToken: process.env.TURSO_AUTH_TOKEN,
    };
  }
  if (process.env.VERCEL) {
    return { url: "file:/tmp/obele.db" };
  }
  return { url: process.env.DATABASE_URL || "file:data/obele.db" };
}

export function getDb() {
  if (!db) {
    const config = getDatabaseUrl();
    const client = createClient(config);
    db = drizzle(client, { schema });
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
