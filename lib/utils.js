// Shared helpers usable on both the server and the client.

/** Returns a safe href: relative paths, anchors, http(s), mailto and tel only. */
export function safeHref(value, fallback = "#") {
  if (typeof value !== "string") return fallback;
  const href = value.trim();
  if (!href || /[\u0000-\u001F\u007F]/.test(href)) return fallback;
  if (href.startsWith("/") && !/^\/[\\/]/.test(href)) return href;
  if (href.startsWith("#") || href.startsWith("?")) return href;
  try {
    const url = new URL(href);
    if (["http:", "https:", "mailto:", "tel:"].includes(url.protocol)) return url.href;
  } catch {
    // Not an absolute URL.
  }
  return fallback;
}

/** Returns a safe mailto: URI or empty string. */
export function safeMailto(value) {
  if (typeof value !== "string") return "";
  const email = value.trim();
  if (!email || email.length > 200 || !/^[^\s@<>?&#/\\]+@[^\s@<>?&#/\\]+\.[^\s@<>?&#/\\]+$/.test(email)) {
    return "";
  }
  return `mailto:${email}`;
}

/** Returns a safe tel: URI or empty string. */
export function safeTel(value) {
  if (typeof value !== "string") return "";
  const raw = value.trim();
  if (!raw || raw.length > 32 || !/^[0-9+().\s-]+$/.test(raw)) return "";
  const digits = raw.replace(/\D/g, "");
  return digits.length >= 3 ? `tel:${raw.replace(/\s+/g, "")}` : "";
}

/** Returns a safe image/media src (relative or http/https) or null. */
export function safeSrc(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  const src = value.trim();
  if (/[\u0000-\u001F\u007F]/.test(src)) return null;
  if (src.startsWith("/") && !/^\/[\\/]/.test(src)) return src;
  try {
    const url = new URL(src);
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {
    // ignore
  }
  return null;
}

export function isExternal(href) {
  return /^https?:\/\//i.test(href || "");
}

/** Normalises a path like "/about/#vision" to its first segment ("about"). */
export function firstSegment(href) {
  if (typeof href !== "string" || !href.startsWith("/")) return null;
  const path = href.split(/[?#]/)[0];
  return path.split("/").filter(Boolean)[0] || "home";
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

// ---------------- YouTube ----------------

/** Extracts the 11-character YouTube video id from common URL formats (or a bare id). */
export function youtubeId(input) {
  if (typeof input !== "string") return null;
  const value = input.trim();
  if (/^[\w-]{11}$/.test(value)) return value;
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  const host = url.hostname.replace(/^www\.|^m\./, "");
  let id = null;
  if (host === "youtu.be") {
    id = url.pathname.split("/")[1];
  } else if (host === "youtube.com" || host === "youtube-nocookie.com" || host === "music.youtube.com") {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else {
      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (match) id = match[1];
    }
  }
  return id && /^[\w-]{11}$/.test(id) ? id : null;
}

export function youtubeEmbed(input, autoplay = true) {
  const id = youtubeId(input);
  return id
    ? `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1${autoplay ? "&autoplay=1" : ""}`
    : null;
}

export function youtubeThumb(input) {
  const id = youtubeId(input);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
