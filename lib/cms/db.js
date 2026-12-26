import "server-only";
import { createClient } from "@libsql/client";
import { mkdirSync } from "node:fs";
import path from "node:path";
import { buildSeed } from "./seed";

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS kv (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER,
    updated_by INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS entries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    collection TEXT NOT NULL,
    slug TEXT,
    position INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    data TEXT NOT NULL,
    created_at INTEGER,
    updated_at INTEGER,
    updated_by INTEGER
  )`,
  `CREATE UNIQUE INDEX IF NOT EXISTS entries_collection_slug
    ON entries(collection, slug) WHERE slug IS NOT NULL AND slug <> ''`,
  `CREATE INDEX IF NOT EXISTS entries_collection_position ON entries(collection, position)`,
  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    role TEXT NOT NULL DEFAULT 'editor',
    password_hash TEXT NOT NULL,
    active INTEGER NOT NULL DEFAULT 1,
    created_at INTEGER,
    last_login INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS sessions_user_id ON sessions(user_id)`,
  `CREATE INDEX IF NOT EXISTS sessions_expires_at ON sessions(expires_at)`,
  `CREATE TABLE IF NOT EXISTS media (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL,
    name TEXT,
    mime TEXT,
    size INTEGER,
    provider TEXT,
    provider_id TEXT,
    resource_type TEXT,
    created_at INTEGER,
    created_by INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT,
    name TEXT,
    email TEXT,
    message TEXT,
    meta TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS revisions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    entity TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    data TEXT NOT NULL,
    user_id INTEGER,
    user_name TEXT,
    created_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS revisions_entity ON revisions(entity, entity_id, id)`,
  `CREATE TABLE IF NOT EXISTS rate_limits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    window_start INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS rate_limits_window_start ON rate_limits(window_start)`,
];

export function isDatabaseConfigured() {
  if (process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL) return true;
  return !(process.env.VERCEL || process.env.CF_PAGES);
}

function connectionConfig() {
  const url = process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL;
  if (url) {
    return {
      url,
      authToken: process.env.DATABASE_AUTH_TOKEN || process.env.TURSO_AUTH_TOKEN || undefined,
    };
  }
  if (process.env.VERCEL || process.env.CF_PAGES) {
    throw new Error(
      "DATABASE_URL is not configured. Create a free Turso database and set DATABASE_URL and DATABASE_AUTH_TOKEN in the hosting environment variables."
    );
  }
  mkdirSync(path.join(process.cwd(), "data"), { recursive: true });
  return { url: "file:data/mudrajat.db" };
}

async function initialise(client) {
  await client.batch(SCHEMA, "write");
  // Seed once: the first writer that inserts the marker performs the seeding.
  const marker = await client.execute({
    sql: "INSERT INTO kv (key, value, updated_at) VALUES ('__seeded', '1', ?) ON CONFLICT(key) DO NOTHING",
    args: [Date.now()],
  });
  if (marker.rowsAffected === 1) {
    const seed = buildSeed();
    const now = Date.now();
    const statements = [
      ...Object.entries(seed.kv).map(([key, value]) => ({
        sql: "INSERT OR REPLACE INTO kv (key, value, updated_at) VALUES (?, ?, ?)",
        args: [key, JSON.stringify(value), now],
      })),
      ...seed.entries.map((entry, index) => ({
        sql: `INSERT INTO entries (collection, slug, position, published, data, created_at, updated_at)
              VALUES (?, ?, ?, 1, ?, ?, ?)`,
        args: [entry.collection, entry.slug || null, entry.position ?? index, JSON.stringify(entry.data), now, now],
      })),
    ];
    await client.batch(statements, "write");
  }
  return client;
}

const globalKey = Symbol.for("mudrajat.db");

/** Returns a ready (schema + seed) libSQL client. Works with a local file or Turso. */
export function getDb() {
  if (!globalThis[globalKey]) {
    const client = createClient(connectionConfig());
    globalThis[globalKey] = initialise(client).catch((error) => {
      globalThis[globalKey] = null;
      throw error;
    });
  }
  return globalThis[globalKey];
}

export async function query(sql, args = []) {
  const db = await getDb();
  return db.execute({ sql, args });
}

export async function batch(statements) {
  const db = await getDb();
  return db.batch(statements, "write");
}
