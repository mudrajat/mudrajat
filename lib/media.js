import "server-only";
import { createHash } from "node:crypto";

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_FILE_BYTES = 20 * 1024 * 1024;

export const ALLOWED_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
  "image/svg+xml",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

function cloudinaryEnv() {
  const fromUrl = process.env.CLOUDINARY_URL?.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || fromUrl?.[3];
  const apiKey = process.env.CLOUDINARY_API_KEY || fromUrl?.[1];
  const apiSecret = process.env.CLOUDINARY_API_SECRET || fromUrl?.[2];
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

/** Chooses the media provider: explicit MEDIA_PROVIDER, otherwise Cloudinary > Vercel Blob > local (dev only). */
export function mediaProvider() {
  const explicit = process.env.MEDIA_PROVIDER;
  if (explicit === "cloudinary" && cloudinaryEnv()) return "cloudinary";
  if (explicit === "blob" && process.env.BLOB_READ_WRITE_TOKEN) return "blob";
  if (explicit === "local") return "local";
  if (cloudinaryEnv()) return "cloudinary";
  if (process.env.BLOB_READ_WRITE_TOKEN) return "blob";
  if (process.env.VERCEL || process.env.CF_PAGES) return "none";
  return "local";
}

/** Public (non-secret) configuration for the browser uploader. */
export function publicMediaConfig() {
  const provider = mediaProvider();
  const config = { provider, maxImage: MAX_IMAGE_BYTES, maxFile: MAX_FILE_BYTES, allowed: ALLOWED_TYPES };
  if (provider === "cloudinary") {
    const { cloudName, apiKey } = cloudinaryEnv();
    Object.assign(config, { cloudName, apiKey, folder: process.env.CLOUDINARY_FOLDER || "mudrajat" });
  }
  return config;
}

function cloudinarySignature(params, secret) {
  const toSign = Object.keys(params)
    .filter((key) => params[key] !== undefined && params[key] !== "")
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return createHash("sha1").update(toSign + secret).digest("hex");
}

export function signCloudinaryUpload() {
  const env = cloudinaryEnv();
  if (!env) throw new Error("Cloudinary غير مهيأ.");
  const params = { folder: process.env.CLOUDINARY_FOLDER || "mudrajat", timestamp: Math.floor(Date.now() / 1000) };
  return { ...params, signature: cloudinarySignature(params, env.apiSecret), apiKey: env.apiKey, cloudName: env.cloudName };
}

/** Best-effort deletion of the stored file at the provider. */
export async function deleteStoredFile(item) {
  try {
    if (item.provider === "cloudinary" && item.providerId) {
      const env = cloudinaryEnv();
      if (!env) return;
      const params = { public_id: item.providerId, timestamp: Math.floor(Date.now() / 1000) };
      const body = new URLSearchParams({
        ...params,
        timestamp: String(params.timestamp),
        api_key: env.apiKey,
        signature: cloudinarySignature(params, env.apiSecret),
      });
      await fetch(
        `https://api.cloudinary.com/v1_1/${env.cloudName}/${item.resourceType || "image"}/destroy`,
        { method: "POST", body }
      );
    } else if (item.provider === "blob" && process.env.BLOB_READ_WRITE_TOKEN) {
      const { del } = await import("@vercel/blob");
      await del(item.url);
    } else if (item.provider === "local" && item.url?.startsWith("/uploads/")) {
      const { unlink } = await import("node:fs/promises");
      const path = await import("node:path");
      const file = path.join(process.cwd(), "public", "uploads", path.basename(item.url));
      await unlink(file).catch(() => {});
    }
  } catch (error) {
    console.error("Media deletion failed:", error);
  }
}
