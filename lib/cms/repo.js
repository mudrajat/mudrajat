import "server-only";
import { query, batch } from "./db";
import { COLLECTIONS } from "./schema";
import { safeSrc, SLUG_RE } from "../utils";
import {
  isPlainObject,
  sanitiseUiOverrides,
  stripDangerousKeys,
  UserFacingError,
} from "../security";

const MAX_REVISIONS = 30;
const MAX_JSON = 1_000_000;
const MAX_BACKUP_ENTRIES = 2000;
const MAX_BACKUP_MEDIA = 5000;
const ALLOWED_KV_KEYS = new Set(["settings", "menus", "ui"]);
const ALLOWED_MEDIA_PROVIDERS = new Set(["local", "cloudinary", "blob", "external"]);
const RESERVED_PAGE_SLUGS = new Set([
  "admin",
  "api",
  "search",
  "_next",
  "project",
  "article",
  "missing",
  "uploads",
  "assets",
]);

const parse = (text, fallback) => {
  try {
    return JSON.parse(text);
  } catch {
    return fallback;
  }
};

function stringify(value) {
  const json = JSON.stringify(value ?? null);
  if (json.length > MAX_JSON) throw new UserFacingError("حجم المحتوى كبير جدًا.");
  return json;
}

function rowToEntry(row) {
  return {
    id: Number(row.id),
    collection: row.collection,
    slug: row.slug || "",
    position: Number(row.position),
    published: Number(row.published) === 1,
    updatedAt: row.updated_at ? Number(row.updated_at) : null,
    data: parse(row.data, {}),
  };
}

// ---------------- Key/value documents (settings, menus, ui texts) ----------------

export async function getKV(key, fallback = null) {
  const result = await query("SELECT value FROM kv WHERE key = ?", [key]);
  return result.rows[0] ? parse(result.rows[0].value, fallback) : fallback;
}

export async function getKVs(keys) {
  const placeholders = keys.map(() => "?").join(",");
  const result = await query(`SELECT key, value FROM kv WHERE key IN (${placeholders})`, keys);
  return Object.fromEntries(result.rows.map((row) => [row.key, parse(row.value, null)]));
}

export async function setKV(key, value, user) {
  if (!ALLOWED_KV_KEYS.has(key)) {
    throw new UserFacingError("مفتاح الإعدادات غير معروف.");
  }
  const cleanValue = key === "ui" ? sanitiseUiOverrides(value) : stripDangerousKeys(value);
  const previous = await query("SELECT value FROM kv WHERE key = ?", [key]);
  const now = Date.now();
  const statements = [];
  if (previous.rows[0]) statements.push(revisionStatement("kv", key, previous.rows[0].value, user, now));
  statements.push({
    sql: `INSERT INTO kv (key, value, updated_at, updated_by) VALUES (?, ?, ?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at, updated_by = excluded.updated_by`,
    args: [key, stringify(cleanValue), now, user?.id ?? null],
  });
  await batch(statements);
  await pruneRevisions("kv", key);
}

// ---------------- Entries (pages + collections) ----------------

export async function listEntries(collection, { publishedOnly = false } = {}) {
  const result = await query(
    `SELECT * FROM entries WHERE collection = ? ${publishedOnly ? "AND published = 1" : ""} ORDER BY position, id`,
    [collection]
  );
  return result.rows.map(rowToEntry);
}

export async function listAllPublished() {
  const result = await query("SELECT * FROM entries WHERE published = 1 ORDER BY collection, position, id");
  return result.rows.map(rowToEntry);
}

export async function getEntry(id) {
  const result = await query("SELECT * FROM entries WHERE id = ?", [id]);
  return result.rows[0] ? rowToEntry(result.rows[0]) : null;
}

export async function getEntryBySlug(collection, slug) {
  const result = await query("SELECT * FROM entries WHERE collection = ? AND slug = ?", [collection, slug]);
  return result.rows[0] ? rowToEntry(result.rows[0]) : null;
}

export async function saveEntry({ id, collection, slug, data, published }, user) {
  const now = Date.now();
  const cleanSlug = slug ? String(slug) : null;
  const cleanData = stripDangerousKeys(isPlainObject(data) ? data : {});
  if (cleanSlug) {
    const clash = await query("SELECT id FROM entries WHERE collection = ? AND slug = ? AND id <> ?", [
      collection,
      cleanSlug,
      id || 0,
    ]);
    if (clash.rows.length) throw new UserFacingError("المعرّف (slug) مستخدم مسبقًا في هذا القسم.");
  }
  if (id) {
    const existing = await getEntry(id);
    if (!existing || existing.collection !== collection) throw new UserFacingError("العنصر غير موجود.");
    await batch([
      revisionStatement(
        "entry",
        String(id),
        JSON.stringify({ slug: existing.slug, published: existing.published, data: existing.data }),
        user,
        now
      ),
      {
        sql: "UPDATE entries SET slug = ?, data = ?, published = ?, updated_at = ?, updated_by = ? WHERE id = ?",
        args: [cleanSlug, stringify(cleanData), published ? 1 : 0, now, user?.id ?? null, id],
      },
    ]);
    await pruneRevisions("entry", String(id));
    return id;
  }
  const max = await query("SELECT COALESCE(MAX(position), -1) AS p FROM entries WHERE collection = ?", [collection]);
  const result = await query(
    `INSERT INTO entries (collection, slug, position, published, data, created_at, updated_at, updated_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [collection, cleanSlug, Number(max.rows[0].p) + 1, published ? 1 : 0, stringify(cleanData), now, now, user?.id ?? null]
  );
  return Number(result.lastInsertRowid);
}

export async function deleteEntry(id, user) {
  const existing = await getEntry(id);
  if (!existing) return null;
  await batch([
    revisionStatement(
      "deleted",
      existing.collection,
      JSON.stringify({ slug: existing.slug, published: existing.published, data: existing.data }),
      user,
      Date.now()
    ),
    { sql: "DELETE FROM entries WHERE id = ?", args: [id] },
  ]);
  return existing;
}

export async function reorderEntries(collection, ids) {
  await batch(
    ids.map((id, index) => ({
      sql: "UPDATE entries SET position = ? WHERE id = ? AND collection = ?",
      args: [index, Number(id), collection],
    }))
  );
}

export async function countEntries() {
  const result = await query("SELECT collection, COUNT(*) AS n FROM entries GROUP BY collection");
  return Object.fromEntries(result.rows.map((row) => [row.collection, Number(row.n)]));
}

// ---------------- Revisions ----------------

function revisionStatement(entity, entityId, dataText, user, now) {
  return {
    sql: "INSERT INTO revisions (entity, entity_id, data, user_id, user_name, created_at) VALUES (?, ?, ?, ?, ?, ?)",
    args: [entity, entityId, dataText, user?.id ?? null, user?.name || user?.email || null, now],
  };
}

async function pruneRevisions(entity, entityId) {
  await query(
    `DELETE FROM revisions WHERE entity = ? AND entity_id = ? AND id NOT IN (
       SELECT id FROM revisions WHERE entity = ? AND entity_id = ? ORDER BY id DESC LIMIT ?)`,
    [entity, entityId, entity, entityId, MAX_REVISIONS]
  );
}

export async function listRevisions(entity, entityId) {
  const result = await query(
    "SELECT id, user_name, created_at FROM revisions WHERE entity = ? AND entity_id = ? ORDER BY id DESC LIMIT ?",
    [entity, String(entityId), MAX_REVISIONS]
  );
  return result.rows.map((row) => ({ id: Number(row.id), userName: row.user_name, createdAt: Number(row.created_at) }));
}

export async function listDeleted() {
  const result = await query(
    "SELECT id, entity_id, data, user_name, created_at FROM revisions WHERE entity = 'deleted' ORDER BY id DESC LIMIT 50"
  );
  return result.rows.map((row) => {
    const payload = parse(row.data, {});
    return {
      id: Number(row.id),
      collection: row.entity_id,
      slug: payload.slug,
      title: payload.data?.title || payload.slug || "",
      userName: row.user_name,
      createdAt: Number(row.created_at),
    };
  });
}

export async function getRevision(id) {
  const result = await query("SELECT * FROM revisions WHERE id = ?", [id]);
  const row = result.rows[0];
  return row ? { id: Number(row.id), entity: row.entity, entityId: row.entity_id, data: parse(row.data, null) } : null;
}

export async function recentActivity(limit = 8) {
  const result = await query(
    `SELECT id, collection, slug, data, updated_at FROM entries WHERE updated_at IS NOT NULL
     ORDER BY updated_at DESC LIMIT ?`,
    [limit]
  );
  return result.rows.map((row) => {
    const data = parse(row.data, {});
    return {
      id: Number(row.id),
      collection: row.collection,
      title: data.title || row.slug || "",
      updatedAt: Number(row.updated_at),
    };
  });
}

// ---------------- Media ----------------

export async function listMedia() {
  const result = await query("SELECT * FROM media ORDER BY id DESC LIMIT 500");
  return result.rows.map((row) => ({
    id: Number(row.id),
    url: row.url,
    name: row.name,
    mime: row.mime,
    size: Number(row.size || 0),
    provider: row.provider,
    providerId: row.provider_id,
    resourceType: row.resource_type,
    createdAt: Number(row.created_at),
  }));
}

export async function addMedia(item, user) {
  const result = await query(
    `INSERT INTO media (url, name, mime, size, provider, provider_id, resource_type, created_at, created_by)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      item.url,
      item.name || null,
      item.mime || null,
      item.size || 0,
      item.provider || null,
      item.providerId || null,
      item.resourceType || null,
      Date.now(),
      user?.id ?? null,
    ]
  );
  return Number(result.lastInsertRowid);
}

export async function getMedia(id) {
  const result = await query("SELECT * FROM media WHERE id = ?", [id]);
  const row = result.rows[0];
  return row
    ? { id: Number(row.id), url: row.url, provider: row.provider, providerId: row.provider_id, resourceType: row.resource_type }
    : null;
}

export async function removeMedia(id) {
  await query("DELETE FROM media WHERE id = ?", [id]);
}

// ---------------- Submissions ----------------

export async function addSubmission({ kind, name, email, message, meta }) {
  await query("INSERT INTO submissions (kind, name, email, message, meta, created_at) VALUES (?, ?, ?, ?, ?, ?)", [
    kind,
    name,
    email,
    message,
    JSON.stringify(meta || {}),
    Date.now(),
  ]);
}

export async function listSubmissions() {
  const result = await query("SELECT * FROM submissions ORDER BY id DESC LIMIT 500");
  return result.rows.map((row) => ({
    id: Number(row.id),
    kind: row.kind,
    name: row.name,
    email: row.email,
    message: row.message,
    read: Number(row.is_read) === 1,
    createdAt: Number(row.created_at),
  }));
}

export async function countUnread() {
  const result = await query("SELECT COUNT(*) AS n FROM submissions WHERE is_read = 0");
  return Number(result.rows[0].n);
}

// ---------------- Backup ----------------

export async function exportAll() {
  const [kv, entries, media] = await Promise.all([
    query("SELECT key, value FROM kv WHERE key NOT LIKE '\\_\\_%' ESCAPE '\\'"),
    query("SELECT * FROM entries ORDER BY collection, position, id"),
    query("SELECT url, name, mime, size, provider, provider_id, resource_type FROM media ORDER BY id"),
  ]);
  return {
    format: "mudrajat-cms",
    version: 1,
    exportedAt: new Date().toISOString(),
    kv: Object.fromEntries(kv.rows.map((row) => [row.key, parse(row.value, null)])),
    entries: entries.rows.map((row) => {
      const entry = rowToEntry(row);
      return {
        collection: entry.collection,
        slug: entry.slug,
        position: entry.position,
        published: entry.published,
        data: entry.data,
      };
    }),
    media: media.rows.map((row) => ({
      url: row.url,
      name: row.name,
      mime: row.mime,
      size: Number(row.size || 0),
      provider: row.provider,
      providerId: row.provider_id,
      resourceType: row.resource_type,
    })),
  };
}

export async function importAll(payload, user) {
  if (
    !isPlainObject(payload) ||
    payload.format !== "mudrajat-cms" ||
    !Array.isArray(payload.entries) ||
    !isPlainObject(payload.kv)
  ) {
    throw new UserFacingError("ملف النسخة الاحتياطية غير صالح.");
  }

  if (payload.entries.length > MAX_BACKUP_ENTRIES) {
    throw new UserFacingError(`عدد العناصر في النسخة الاحتياطية يتجاوز الحد المسموح (${MAX_BACKUP_ENTRIES}).`);
  }
  if (Array.isArray(payload.media) && payload.media.length > MAX_BACKUP_MEDIA) {
    throw new UserFacingError(`عدد ملفات الوسائط يتجاوز الحد المسموح (${MAX_BACKUP_MEDIA}).`);
  }

  const now = Date.now();
  const kvStatements = [];
  for (const [key, rawValue] of Object.entries(payload.kv)) {
    if (!ALLOWED_KV_KEYS.has(key)) continue;
    const cleanValue = key === "ui" ? sanitiseUiOverrides(rawValue) : stripDangerousKeys(rawValue);
    kvStatements.push({
      sql: "INSERT OR REPLACE INTO kv (key, value, updated_at, updated_by) VALUES (?, ?, ?, ?)",
      args: [key, stringify(cleanValue), now, user?.id ?? null],
    });
  }

  const seenSlugs = new Set();
  const entryStatements = [];
  for (let index = 0; index < payload.entries.length; index++) {
    const entry = payload.entries[index];
    if (!isPlainObject(entry)) throw new UserFacingError("أحد العناصر في النسخة الاحتياطية غير صالح.");
    const collection = String(entry.collection || "");
    if (!Object.hasOwn(COLLECTIONS, collection)) {
      throw new UserFacingError(`قسم غير معروف في النسخة الاحتياطية: ${collection}`);
    }
    const slug = entry.slug ? String(entry.slug).trim() : null;
    if (slug) {
      if (!SLUG_RE.test(slug) || (collection === "pages" && RESERVED_PAGE_SLUGS.has(slug))) {
        throw new UserFacingError(`معرّف غير صالح في النسخة الاحتياطية: ${slug}`);
      }
      const key = `${collection}:${slug}`;
      if (seenSlugs.has(key)) {
        throw new UserFacingError(`معرّف مكرّر في النسخة الاحتياطية: ${slug}`);
      }
      seenSlugs.add(key);
    } else if (COLLECTIONS[collection].slug === "required") {
      throw new UserFacingError(`عنصر بدون معرّف (slug) في قسم ${collection}.`);
    }

    const published = collection === "pages" && slug === "home" ? 1 : entry.published === false ? 0 : 1;
    const cleanData = stripDangerousKeys(isPlainObject(entry.data) ? entry.data : {});
    const position = Number.isFinite(Number(entry.position)) ? Number(entry.position) : index;
    entryStatements.push({
      sql: `INSERT INTO entries (collection, slug, position, published, data, created_at, updated_at, updated_by)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [collection, slug, position, published, stringify(cleanData), now, now, user?.id ?? null],
    });
  }

  const statements = [{ sql: "DELETE FROM entries", args: [] }, ...kvStatements, ...entryStatements];

  if (Array.isArray(payload.media)) {
    statements.push({ sql: "DELETE FROM media", args: [] });
    for (const item of payload.media) {
      if (!isPlainObject(item)) continue;
      const url = safeSrc(item.url);
      if (!url) continue;
      const provider = ALLOWED_MEDIA_PROVIDERS.has(item.provider) ? item.provider : "external";
      const resourceType = item.resourceType === "raw" ? "raw" : item.resourceType === "image" ? "image" : null;
      const providerId =
        provider === "external" || !item.providerId ? null : String(item.providerId).slice(0, 300);
      const size = Number.isFinite(Number(item.size)) && Number(item.size) >= 0 ? Math.floor(Number(item.size)) : 0;
      statements.push({
        sql: `INSERT INTO media (url, name, mime, size, provider, provider_id, resource_type, created_at, created_by)
              VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        args: [
          url,
          item.name ? String(item.name).slice(0, 200) : null,
          item.mime ? String(item.mime).slice(0, 100) : null,
          size,
          provider,
          providerId,
          resourceType,
          now,
          user?.id ?? null,
        ],
      });
    }
  }
  await batch(statements);
}
