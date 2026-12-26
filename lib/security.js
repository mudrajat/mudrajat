import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { ui as defaultUi } from "../content/i18n";

/** Error whose message is safe to display directly to end users. */
export class UserFacingError extends Error {
  constructor(message) {
    super(message);
    this.name = "UserFacingError";
  }
}

export function isHostedProduction() {
  return Boolean(process.env.VERCEL || process.env.CF_PAGES);
}

/** Constant-time string comparison using SHA-256 digests (avoids length & timing leaks). */
export function constantTimeEqual(a, b) {
  const hashA = createHash("sha256").update(String(a ?? ""), "utf8").digest();
  const hashB = createHash("sha256").update(String(b ?? ""), "utf8").digest();
  return timingSafeEqual(hashA, hashB);
}

/** Removes ASCII control characters (optionally preserving newlines/tabs for multiline text). */
export function sanitizeText(value, { multiline = false, maxLength = 5000 } = {}) {
  const raw = String(value ?? "");
  const cleaned = multiline
    ? raw.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    : raw.replace(/[\u0000-\u001F\u007F]/g, "");
  return cleaned.trim().slice(0, maxLength);
}

const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

/** Recursively strips prototype-pollution keys and limits nesting depth. */
export function stripDangerousKeys(value, depth = 0) {
  if (depth > 20) throw new UserFacingError("بنية البيانات متداخلة أكثر من الحد المسموح.");
  if (Array.isArray(value)) {
    return value.map((item) => stripDangerousKeys(item, depth + 1));
  }
  if (value && typeof value === "object") {
    const out = {};
    for (const [key, val] of Object.entries(value)) {
      if (FORBIDDEN_KEYS.has(key)) continue;
      out[key] = stripDangerousKeys(val, depth + 1);
    }
    return out;
  }
  return value;
}

export function isPlainObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function isPositiveInt(value) {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= Number.MAX_SAFE_INTEGER;
}

/** Validates an internal /admin redirect target to prevent open redirects or login loops. */
export function safeAdminRedirect(value, fallback = "/admin/") {
  if (typeof value !== "string") return fallback;
  const trimmed = value.trim();
  if (!trimmed || /[\u0000-\u001F\u007F\\]/.test(trimmed)) return fallback;
  if (!trimmed.startsWith("/admin") || trimmed.startsWith("//")) return fallback;
  try {
    const parsed = new URL(trimmed, "http://localhost");
    if (parsed.origin !== "http://localhost") return fallback;
    const p = parsed.pathname.replace(/\/+$/, "");
    if (p !== "/admin" && !p.startsWith("/admin/")) return fallback;
    if (p === "/admin/login" || p.startsWith("/admin/login/") || p === "/admin/setup" || p.startsWith("/admin/setup/")) {
      return fallback;
    }
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return fallback;
  }
}

/** Allowlist of string UI keys that may be overridden via the CMS. */
const ALLOWED_UI_KEYS = new Set(
  Object.entries(defaultUi.ar)
    .filter(([, val]) => typeof val === "string")
    .map(([key]) => key)
);
const ALLOWED_SEARCH_KIND_KEYS = new Set(Object.keys(defaultUi.ar.searchKinds || {}));

export function sanitiseUiOverrides(raw) {
  const clean = { ar: {}, en: {} };
  if (!isPlainObject(raw)) return clean;
  for (const lang of ["ar", "en"]) {
    const bucket = raw[lang];
    if (!isPlainObject(bucket)) continue;
    for (const [key, value] of Object.entries(bucket)) {
      if (FORBIDDEN_KEYS.has(key) || typeof value !== "string") continue;
      const validKey =
        ALLOWED_UI_KEYS.has(key) ||
        (key.startsWith("searchKinds.") && ALLOWED_SEARCH_KIND_KEYS.has(key.slice("searchKinds.".length)));
      if (!validKey) continue;
      const text = sanitizeText(value, { maxLength: 500 });
      if (text) clean[lang][key] = text;
    }
  }
  return clean;
}

/**
 * Verifies that a mutating Route Handler request originates from the same origin.
 * Defends against CSRF on JSON, multipart, and empty-body API routes.
 */
export function verifySameOrigin(request) {
  const fetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (fetchSite && fetchSite !== "same-origin" && fetchSite !== "none") {
    return false;
  }

  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim().toLowerCase();
  const host = (forwardedHost || request.headers.get("host") || "").trim().toLowerCase();
  if (!host) return false;

  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  const origin = request.headers.get("origin");
  const referer = request.headers.get("referer");
  const source = origin || referer;

  if (!source) {
    // Reject cross-site/origin-less mutations unless browser explicitly tagged same-origin.
    return fetchSite === "same-origin";
  }

  try {
    const parsed = new URL(source);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return false;
    if (parsed.host.toLowerCase() !== host) return false;
    if (forwardedProto === "https" && parsed.protocol !== "https:") return false;
    return true;
  } catch {
    return false;
  }
}

/** Safely parses a JSON request body with Content-Type and byte-size enforcement. */
export async function readJsonBody(request, maxBytes = 65_536) {
  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("application/json")) {
    return { error: "نوع المحتوى غير مدعوم.", status: 415 };
  }

  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    return { error: "حجم الطلب يتجاوز الحد المسموح.", status: 413 };
  }

  let text;
  try {
    text = await request.text();
  } catch {
    return { error: "تعذّر قراءة الطلب.", status: 400 };
  }

  if (Buffer.byteLength(text, "utf8") > maxBytes) {
    return { error: "حجم الطلب يتجاوز الحد المسموح.", status: 413 };
  }

  try {
    const parsed = JSON.parse(text);
    return { data: stripDangerousKeys(parsed) };
  } catch {
    return { error: "طلب غير صالح.", status: 400 };
  }
}

/** Validates actual file binary signatures (magic bytes) against claimed MIME types. */
export function verifyMagicBytes(buffer, mime) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) return false;

  switch (mime) {
    case "image/jpeg":
      return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;

    case "image/png":
      return (
        buffer.length >= 8 &&
        buffer[0] === 0x89 &&
        buffer[1] === 0x50 &&
        buffer[2] === 0x4e &&
        buffer[3] === 0x47 &&
        buffer[4] === 0x0d &&
        buffer[5] === 0x0a &&
        buffer[6] === 0x1a &&
        buffer[7] === 0x0a
      );

    case "image/gif": {
      if (buffer.length < 6) return false;
      const head = buffer.subarray(0, 6).toString("ascii");
      return head === "GIF87a" || head === "GIF89a";
    }

    case "image/webp":
      return (
        buffer.length >= 12 &&
        buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
        buffer.subarray(8, 12).toString("ascii") === "WEBP"
      );

    case "image/avif": {
      if (buffer.length < 12) return false;
      if (buffer.subarray(4, 8).toString("ascii") !== "ftyp") return false;
      const header = buffer.subarray(8, Math.min(buffer.length, 32)).toString("ascii");
      return header.includes("avif") || header.includes("avis") || header.includes("mif1") || header.includes("msf1");
    }

    case "application/pdf":
      return buffer.length >= 5 && buffer.subarray(0, 5).toString("ascii") === "%PDF-";

    case "application/msword":
    case "application/vnd.ms-excel":
    case "application/vnd.ms-powerpoint":
      return (
        buffer.length >= 8 &&
        buffer[0] === 0xd0 &&
        buffer[1] === 0xcf &&
        buffer[2] === 0x11 &&
        buffer[3] === 0xe0 &&
        buffer[4] === 0xa1 &&
        buffer[5] === 0xb1 &&
        buffer[6] === 0x1a &&
        buffer[7] === 0xe1
      );

    case "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":
    case "application/vnd.openxmlformats-officedocument.presentationml.presentation":
      return (
        buffer.length >= 4 &&
        buffer[0] === 0x50 &&
        buffer[1] === 0x4b &&
        (buffer[2] === 0x03 || buffer[2] === 0x05 || buffer[2] === 0x07) &&
        (buffer[3] === 0x04 || buffer[3] === 0x06 || buffer[3] === 0x08)
      );

    default:
      return false;
  }
}

export function isValidCloudinaryUrl(url, cloudName) {
  if (!cloudName || typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname === "res.cloudinary.com" &&
      parsed.pathname.startsWith(`/${cloudName}/`)
    );
  } catch {
    return false;
  }
}

export function isValidCloudinaryPublicId(publicId, folder) {
  if (typeof publicId !== "string" || !publicId || publicId.length > 300) return false;
  if (publicId.includes("..") || publicId.startsWith("/")) return false;
  if (!/^[a-zA-Z0-9/_.-]+$/.test(publicId)) return false;
  if (folder && !publicId.startsWith(`${folder}/`)) return false;
  return true;
}

export function isValidBlobUrl(url) {
  if (typeof url !== "string") return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === "https:" &&
      parsed.hostname.endsWith(".blob.vercel-storage.com") &&
      parsed.hostname.length > ".blob.vercel-storage.com".length
    );
  } catch {
    return false;
  }
}
