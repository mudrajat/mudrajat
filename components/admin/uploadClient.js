"use client";
import { upload as uploadBlob } from "@vercel/blob/client";

/**
 * Uploads an image or document using whichever free provider is active:
 * Cloudinary Free -> Vercel Blob -> Local filesystem (dev / VPS).
 * Rejects video files because videos are YouTube-only.
 */
export async function uploadMediaFile(file, config) {
  if (!file) throw new Error("لم يتم اختيار ملف.");
  if (file.type?.startsWith("video/")) {
    throw new Error("لا يتم رفع ملفات فيديو للموقع. أضف الفيديوهات عبر روابط يوتيوب فقط.");
  }
  if (file.type === "image/svg+xml" || /\.svg$/i.test(file.name || "")) {
    throw new Error("ملفات SVG غير مدعومة لأسباب أمنية. يرجى رفع صور PNG أو JPEG أو WebP أو AVIF.");
  }

  const provider = config?.provider;
  if (!provider || provider === "none") {
    throw new Error(
      "لم يتم إعداد مزوّد وسائط سحابي بعد (Cloudinary أو Vercel Blob). أضف المتغيرات في إعدادات الاستضافة أو الصق رابطًا مباشرًا."
    );
  }

  if (provider === "local") {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/media/local/", { method: "POST", body: fd });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(json.error || "فشل رفع الملف.");
    return json;
  }

  if (provider === "cloudinary") {
    const resourceType = file.type?.startsWith("image/") ? "image" : "raw";
    const sigRes = await fetch("/api/media/cloudinary/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resourceType }),
    });
    const sig = await sigRes.json().catch(() => ({}));
    if (!sigRes.ok) throw new Error(sig.error || "تعذّر توقيع طلب Cloudinary.");

    const fd = new FormData();
    fd.append("file", file);
    fd.append("api_key", sig.apiKey);
    fd.append("timestamp", String(sig.timestamp));
    fd.append("signature", sig.signature);
    fd.append("folder", sig.folder);
    if (sig.allowedFormats) fd.append("allowed_formats", sig.allowedFormats);

    const cloudRes = await fetch(
      `https://api.cloudinary.com/v1_1/${sig.cloudName}/${resourceType}/upload`,
      { method: "POST", body: fd }
    );
    const cloudJson = await cloudRes.json().catch(() => ({}));
    if (!cloudRes.ok || !cloudJson.secure_url) {
      throw new Error(cloudJson.error?.message || "فشل الرفع إلى Cloudinary.");
    }

    const regRes = await fetch("/api/media/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: cloudJson.secure_url,
        name: file.name,
        mime: file.type,
        size: file.size,
        provider: "cloudinary",
        providerId: cloudJson.public_id,
        resourceType,
      }),
    });
    const regJson = await regRes.json().catch(() => ({}));
    if (!regRes.ok) throw new Error(regJson.error || "تم الرفع لكن تعذّر حفظ السجل.");
    return { ...regJson, url: cloudJson.secure_url, name: file.name, mime: file.type, size: file.size };
  }

  if (provider === "blob") {
    const blob = await uploadBlob(file.name, file, {
      access: "public",
      handleUploadUrl: "/api/media/blob/",
    });
    const regRes = await fetch("/api/media/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        url: blob.url,
        name: file.name,
        mime: file.type || blob.contentType,
        size: file.size,
        provider: "blob",
        providerId: blob.pathname,
        resourceType: file.type?.startsWith("image/") ? "image" : "raw",
      }),
    });
    const regJson = await regRes.json().catch(() => ({}));
    if (!regRes.ok) throw new Error(regJson.error || "تم الرفع لكن تعذّر حفظ السجل.");
    return { ...regJson, url: blob.url, name: file.name, mime: file.type, size: file.size };
  }

  throw new Error("مزوّد الوسائط غير معروف.");
}
