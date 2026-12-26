import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { randomBytes, scrypt, timingSafeEqual, createHash } from "node:crypto";
import { promisify } from "node:util";
import { query } from "./cms/db";

const scryptAsync = promisify(scrypt);
export const SESSION_COOKIE = "mj_session";
export const EDITOR_HINT_COOKIE = "mj_editor";
const SESSION_DAYS = 7;

const SCRYPT_N = 32768;
const SCRYPT_R = 8;
const SCRYPT_P = 1;
const SCRYPT_MAXMEM = 64 * 1024 * 1024;
const DUMMY_SALT = "00000000000000000000000000000000";

const COMMON_WEAK_PASSWORDS = new Set([
  "1234567890",
  "12345678901",
  "123456789012",
  "password123",
  "password1234",
  "qwerty12345",
  "admin12345",
  "admin123456",
  "mudrajat123",
  "0000000000",
]);

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scryptAsync(password, salt, 64, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: SCRYPT_MAXMEM,
  });
  return `scrypt2$${SCRYPT_N}$${SCRYPT_R}$${SCRYPT_P}$${salt}$${key.toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  const parts = String(stored || "").split("$");
  if (parts[0] === "scrypt2" && parts.length === 6) {
    const [, nStr, rStr, pStr, salt, hex] = parts;
    const N = Number(nStr);
    const r = Number(rStr);
    const p = Number(pStr);
    if (
      !salt ||
      !hex ||
      !Number.isInteger(N) ||
      !Number.isInteger(r) ||
      !Number.isInteger(p) ||
      N < 16384 ||
      N > 131072 ||
      r < 1 ||
      r > 16 ||
      p < 1 ||
      p > 4
    ) {
      return false;
    }
    const expected = Buffer.from(hex, "hex");
    if (expected.length === 0) return false;
    const key = await scryptAsync(password, salt, expected.length, { N, r, p, maxmem: 128 * 1024 * 1024 });
    return expected.length === key.length && timingSafeEqual(expected, key);
  }

  // Backwards-compatible verification for legacy scrypt$salt$hex hashes.
  if (parts[0] === "scrypt" && parts.length === 3) {
    const [, salt, hex] = parts;
    if (!salt || !hex) return false;
    const expected = Buffer.from(hex, "hex");
    if (expected.length === 0) return false;
    const key = await scryptAsync(password, salt, expected.length);
    return expected.length === key.length && timingSafeEqual(expected, key);
  }

  return false;
}

/** Performs an equivalent scrypt derivation to prevent timing-based user enumeration. */
export async function dummyVerifyPassword(password) {
  await scryptAsync(String(password || ""), DUMMY_SALT, 64, {
    N: SCRYPT_N,
    r: SCRYPT_R,
    p: SCRYPT_P,
    maxmem: SCRYPT_MAXMEM,
  });
}

export const sha256 = (value) => createHash("sha256").update(String(value ?? "")).digest("hex");

export function validatePassword(password, email = "") {
  if (typeof password !== "string" || password.length < 10) {
    return "كلمة المرور يجب ألا تقل عن 10 أحرف.";
  }
  if (password.length > 200) return "كلمة المرور طويلة جدًا.";
  if (!password.trim() || /^(.)\1+$/.test(password)) {
    return "كلمة المرور ضعيفة جدًا. اختر كلمة مرور أقوى.";
  }
  const lower = password.toLowerCase();
  if (COMMON_WEAK_PASSWORDS.has(lower)) {
    return "كلمة المرور شائعة جدًا. اختر كلمة مرور أقوى.";
  }
  if (email) {
    const cleanEmail = normaliseEmail(email);
    const localPart = cleanEmail.split("@")[0] || "";
    if (cleanEmail && (lower === cleanEmail || (localPart.length >= 4 && lower.includes(localPart)))) {
      return "يجب ألا تحتوي كلمة المرور على البريد الإلكتروني.";
    }
  }
  const classes = [
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^a-zA-Z0-9\s]/.test(password),
  ].filter(Boolean).length;
  if (classes < 2) {
    return "يجب أن تحتوي كلمة المرور على نوعين مختلفين على الأقل (أحرف وأرقام أو رموز).";
  }
  return null;
}

export function normaliseEmail(email) {
  return String(email || "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .trim()
    .toLowerCase();
}

export function isValidEmail(email) {
  if (typeof email !== "string" || email.length > 200 || /[\u0000-\u001F\u007F]/.test(email)) return false;
  const parts = email.split("@");
  if (parts.length !== 2) return false;
  const [local, domain] = parts;
  if (!local || local.length > 64 || !domain || domain.length > 190) return false;
  return /^[^\s@<>?&#/\\]+@[^\s@<>?&#/\\]+\.[^\s@<>?&#/\\]{2,}$/.test(email);
}

function cookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge,
  };
}

export async function createSession(userId) {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  const expires = now + SESSION_DAYS * 86400_000;
  await query("INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)", [
    sha256(token),
    userId,
    expires,
    now,
  ]);
  await query("UPDATE users SET last_login = ? WHERE id = ?", [now, userId]);
  await query("DELETE FROM sessions WHERE expires_at < ?", [now]);
  const store = await cookies();
  store.set(SESSION_COOKIE, token, cookieOptions(SESSION_DAYS * 86400));
  // Non-sensitive UI hint so the public site can show an "edit" shortcut without becoming dynamic.
  store.set(EDITOR_HINT_COOKIE, "1", { ...cookieOptions(SESSION_DAYS * 86400), httpOnly: false });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await query("DELETE FROM sessions WHERE token_hash = ?", [sha256(token)]);
  store.set(SESSION_COOKIE, "", cookieOptions(0));
  store.set(EDITOR_HINT_COOKIE, "", { ...cookieOptions(0), httpOnly: false });
}

export async function destroyAllUserSessions(userId) {
  await query("DELETE FROM sessions WHERE user_id = ?", [Number(userId)]);
}

/** Revokes all existing sessions for userId and issues a fresh session for the current browser. */
export async function rotateSession(userId) {
  await destroyAllUserSessions(userId);
  await createSession(userId);
}

export async function userFromToken(token) {
  if (!token || typeof token !== "string" || token.length < 20 || token.length > 200) return null;
  const result = await query(
    `SELECT u.id, u.email, u.name, u.role FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ? AND u.active = 1`,
    [sha256(token), Date.now()]
  );
  const row = result.rows[0];
  return row ? { id: Number(row.id), email: row.email, name: row.name, role: row.role } : null;
}

export const getCurrentUser = cache(async () => {
  const store = await cookies();
  return userFromToken(store.get(SESSION_COOKIE)?.value);
});

/** Ensures a signed-in user (optionally with the admin role). Redirects to login otherwise. */
export async function requireUser(role) {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login/");
  if (role === "admin" && user.role !== "admin") {
    throw new Error("هذه العملية متاحة لمدير النظام فقط.");
  }
  return user;
}

export async function countUsers() {
  const result = await query("SELECT COUNT(*) AS n FROM users");
  return Number(result.rows[0].n);
}

/** Extracts client IP prioritizing trusted edge/platform headers to resist X-Forwarded-For spoofing. */
export async function clientIp() {
  const h = await headers();
  const direct =
    h.get("cf-connecting-ip") ||
    h.get("x-real-ip") ||
    h.get("x-vercel-forwarded-for");
  if (direct) {
    return direct.split(",")[0].trim().slice(0, 64) || "local";
  }
  const forwarded = h.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return (parts[parts.length - 1] || "local").slice(0, 64);
  }
  return "local";
}

/** Atomic fixed-window rate limiter stored in the database (works across serverless instances). */
export async function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  const safeKey = String(key).slice(0, 200);
  const result = await query(
    `INSERT INTO rate_limits (key, count, window_start) VALUES (?, 1, ?)
     ON CONFLICT(key) DO UPDATE SET
       count = CASE WHEN (? - rate_limits.window_start) > ? THEN 1 ELSE rate_limits.count + 1 END,
       window_start = CASE WHEN (? - rate_limits.window_start) > ? THEN ? ELSE rate_limits.window_start END
     RETURNING count`,
    [safeKey, now, now, windowMs, now, windowMs, now]
  );

  // Probabilistically prune expired rows (> 24h old) to prevent unbounded table growth.
  if (Math.random() < 0.02) {
    await query("DELETE FROM rate_limits WHERE window_start < ?", [now - 86400_000]).catch(() => {});
  }

  const count = Number(result.rows[0]?.count ?? 1);
  return count <= limit;
}

export async function resetRateLimit(key) {
  await query("DELETE FROM rate_limits WHERE key = ?", [String(key).slice(0, 200)]);
}
