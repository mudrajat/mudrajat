import "server-only";
import { createHash } from "node:crypto";
import path from "node:path";
import {
  isValidBlobUrl,
  isValidCloudinaryPublicId,
  isValidCloudinaryUrl,
  UserFacingError,
} from "./security";

export const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
export const MAX_FILE_BYTES = 20 * 1024 * 1024;

// SVG intentionally excluded to prevent stored XSS on same-origin or shared media hosts.
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
];

export const ALLOWED_DOC_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "application/vnd.ms-powerpoint",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation",
];

export const ALLOWED_TYPES = [...ALLOWED_IMAGE_TYPES, ...ALLOWED_DOC_TYPES];

const CLOUDINARY_IMAGE_FORMATS = "jpg,jpeg,png,webp,gif,avif";

export function cloudinaryEnv() {
  const fromUrl = process.env.CLOUDINARY_URL?.match(/^cloudinary:\/\/([^:]+):([^@]+)@(.+)$/);
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME || fromUrl?.[3];
  const apiKey = process.env.CLOUDINARY_API_KEY || fromUrl?.[1];
  const apiSecret = process.env.CLOUDINARY_API_SECRET || fromUrl?.[2];
  return cloudName && apiKey && apiSecret ? { cloudName, apiKey, apiSecret } : null;
}

export function cloudinaryFolder() {
  return (process.env.CLOUDINARY_FOLDER || "mudrajat").replace(/^\/+|\/+$/g, "");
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
    Object.assign(config, { cloudName, apiKey, folder: cloudinaryFolder() });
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

export function signCloudinaryUpload(resourceType = "image") {
  const env = cloudinaryEnv();
  if (!env) throw new UserFacingError("Cloudinary غير مهيأ.");
  const safeType = resourceType === "raw" ? "raw" : "image";
  const folder = cloudinaryFolder();
  const params = {
    folder,
    timestamp: Math.floor(Date.now() / 1000),
    ...(safeType === "image" ? { allowed_formats: CLOUDINARY_IMAGE_FORMATS } : {}),
  };
  return {
    folder,
    timestamp: params.timestamp,
    ...(safeType === "image" ? { allowedFormats: CLOUDINARY_IMAGE_FORMATS } : {}),
    resourceType: safeType,
    signature: cloudinarySignature(params, env.apiSecret),
    apiKey: env.apiKey,
    cloudName: env.cloudName,
  };
}

/** Validates media metadata before registering an external or client-uploaded asset. */
export function validateMediaRegistration({ url, provider, providerId, resourceType }) {
  const allowedProviders = new Set(["external", "cloudinary", "blob"]);
  const cleanProvider = allowedProviders.has(provider) ? provider : "external";

  if (cleanProvider === "cloudinary") {
    const env = cloudinaryEnv();
    if (!env || mediaProvider() !== "cloudinary") {
      throw new UserFacingError("Cloudinary غير مفعّل حاليًا.");
    }
    if (!isValidCloudinaryUrl(url, env.cloudName)) {
      throw new UserFacingError("رابط Cloudinary غير صالح.");
    }
    const folder = cloudinaryFolder();
    if (!isValidCloudinaryPublicId(providerId, folder)) {
      throw new UserFacingError("معرّف ملف Cloudinary غير صالح.");
    }
    const cleanType = resourceType === "raw" ? "raw" : "image";
    return { provider: "cloudinary", providerId, resourceType: cleanType };
  }

  if (cleanProvider === "blob") {
    if (!process.env.BLOB_READ_WRITE_TOKEN || mediaProvider() !== "blob") {
      throw new UserFacingError("Vercel Blob غير مفعّل حاليًا.");
    }
    if (!isValidBlobUrl(url)) {
      throw new UserFacingError("رابط Vercel Blob غير صالح.");
    }
    const cleanType = resourceType === "raw" ? "raw" : "image";
    const cleanId = providerId ? String(providerId).slice(0, 300) : null;
    return { provider: "blob", providerId: cleanId, resourceType: cleanType };
  }

  // External link: never store provider credentials/ids or allow spoofing local uploads.
  if (url.startsWith("/uploads/")) {
    throw new UserFacingError("لا يمكن تسجيل روابط الرفع المحلية كروابط خارجية.");
  }
  return { provider: "external", providerId: null, resourceType: null };
}

/** Best-effort deletion of the stored file at the provider (hardened against SSRF & path injection). */
export async function deleteStoredFile(item) {
  try {
    if (item.provider === "cloudinary" && item.providerId) {
      const env = cloudinaryEnv();
      if (!env) return;
      const folder = cloudinaryFolder();
      if (!isValidCloudinaryPublicId(item.providerId, folder)) return;
      const safeResourceType = item.resourceType === "raw" ? "raw" : "image";
      const params = { public_id: item.providerId, timestamp: Math.floor(Date.now() / 1000) };
      const body = new URLSearchParams({
        ...params,
        timestamp: String(params.timestamp),
        api_key: env.apiKey,
        signature: cloudinarySignature(params, env.apiSecret),
      });
      await fetch(
        `https://api.cloudinary.com/v1_1/${encodeURIComponent(env.cloudName)}/${safeResourceType}/destroy`,
        { method: "POST", body }
      );
    } else if (item.provider === "blob" && process.env.BLOB_READ_WRITE_TOKEN) {
      if (!isValidBlobUrl(item.url)) return;
      const { del } = await import("@vercel/blob");
      await del(item.url);
    } else if (item.provider === "local" && typeof item.url === "string" && item.url.startsWith("/uploads/")) {
      const { unlink } = await import("node:fs/promises");
      const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
      const base = path.basename(item.url);
      if (!base || base === "." || base === "..") return;
      const target = path.resolve(uploadsDir, base);
      if (!target.startsWith(uploadsDir + path.sep)) return;
      await unlink(target).catch(() => {});
    }
  } catch (error) {
    console.error("Media deletion failed:", error);
  }
}
