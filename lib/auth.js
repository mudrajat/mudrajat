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

export async function hashPassword(password) {
  const salt = randomBytes(16).toString("hex");
  const key = await scryptAsync(password, salt, 64);
  return `scrypt$${salt}$${key.toString("hex")}`;
}

export async function verifyPassword(password, stored) {
  const [scheme, salt, hex] = String(stored || "").split("$");
  if (scheme !== "scrypt" || !salt || !hex) return false;
  const expected = Buffer.from(hex, "hex");
  const key = await scryptAsync(password, salt, expected.length);
  return expected.length === key.length && timingSafeEqual(expected, key);
}

const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export function validatePassword(password) {
  if (typeof password !== "string" || password.length < 10) {
    return "كلمة المرور يجب ألا تقل عن 10 أحرف.";
  }
  if (password.length > 200) return "كلمة المرور طويلة جدًا.";
  return null;
}

export function normaliseEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 200;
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
  store.delete(SESSION_COOKIE);
  store.delete(EDITOR_HINT_COOKIE);
}

export async function userFromToken(token) {
  if (!token) return null;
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

export async function clientIp() {
  const h = await headers();
  return (h.get("x-forwarded-for") || h.get("x-real-ip") || "local").split(",")[0].trim();
}

/** Fixed-window rate limiter stored in the database (works across serverless instances). */
export async function rateLimit(key, limit, windowMs) {
  const now = Date.now();
  const result = await query("SELECT count, window_start FROM rate_limits WHERE key = ?", [key]);
  const row = result.rows[0];
  if (!row || now - Number(row.window_start) > windowMs) {
    await query(
      "INSERT INTO rate_limits (key, count, window_start) VALUES (?, 1, ?) ON CONFLICT(key) DO UPDATE SET count = 1, window_start = excluded.window_start",
      [key, now]
    );
    return true;
  }
  if (Number(row.count) >= limit) return false;
  await query("UPDATE rate_limits SET count = count + 1 WHERE key = ?", [key]);
  return true;
}

export async function resetRateLimit(key) {
  await query("DELETE FROM rate_limits WHERE key = ?", [key]);
}
