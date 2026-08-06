import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import * as schema from "./schema";
import { runMigrationsAndSeed } from "./seed";
import fs from "fs";
import path from "path";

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
    const dir = "/tmp";
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    return { url: "file:/tmp/obele.db" };
  }

  const dbUrl = process.env.DATABASE_URL || "file:data/obele.db";
  if (dbUrl.startsWith("file:")) {
    const filePath = dbUrl.replace(/^file:/, "");
    const dir = path.dirname(path.resolve(filePath));
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  }
  return { url: dbUrl };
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

