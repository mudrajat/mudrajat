import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getCurrentUser } from "../../../../lib/auth";
import { addMedia } from "../../../../lib/cms/repo";
import { ALLOWED_TYPES, MAX_FILE_BYTES, MAX_IMAGE_BYTES, mediaProvider } from "../../../../lib/media";
import { sanitizeText, verifyMagicBytes, verifySameOrigin } from "../../../../lib/security";

const NO_STORE = { "Cache-Control": "no-store, private" };

const EXT_MAP = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
  "application/vnd.ms-excel": ".xls",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
  "application/vnd.ms-powerpoint": ".ppt",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
};

export async function POST(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });

  if (mediaProvider() !== "local") {
    return NextResponse.json(
      { error: "الرفع المحلي معطّل في هذه البيئة. استخدم Cloudinary أو Vercel Blob." },
      { status: 400, headers: NO_STORE }
    );
  }

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json({ error: "طلب الرفع غير صالح." }, { status: 400, headers: NO_STORE });
  }

  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "لم يتم اختيار ملف." }, { status: 400, headers: NO_STORE });
  }

  if (!ALLOWED_TYPES.includes(file.type) || !Object.hasOwn(EXT_MAP, file.type)) {
    return NextResponse.json(
      { error: "نوع الملف غير مدعوم. يُسمح بالصور (JPEG/PNG/WebP/GIF/AVIF) وملفات PDF والمستندات فقط." },
      { status: 400, headers: NO_STORE }
    );
  }

  const limit = file.type.startsWith("image/") ? MAX_IMAGE_BYTES : MAX_FILE_BYTES;
  if (file.size <= 0 || file.size > limit) {
    return NextResponse.json(
      { error: `حجم الملف غير صالح أو يتجاوز الحد المسموح (${Math.round(limit / 1024 / 1024)} MB).` },
      { status: 400, headers: NO_STORE }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  if (buffer.length <= 0 || buffer.length > limit) {
    return NextResponse.json(
      { error: `حجم الملف يتجاوز الحد المسموح (${Math.round(limit / 1024 / 1024)} MB).` },
      { status: 400, headers: NO_STORE }
    );
  }

  if (!verifyMagicBytes(buffer, file.type)) {
    return NextResponse.json(
      { error: "محتوى الملف لا يطابق نوعه المصرّح به. تم رفض الرفع لأسباب أمنية." },
      { status: 400, headers: NO_STORE }
    );
  }

  const ext = EXT_MAP[file.type];
  const safeBase =
    String(file.name || "file")
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "")
      .slice(0, 40) || "file";
  const fileName = `${Date.now()}-${randomBytes(8).toString("hex")}-${safeBase}${ext}`;
  const uploadsDir = path.resolve(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const destination = path.resolve(uploadsDir, fileName);
  if (!destination.startsWith(uploadsDir + path.sep)) {
    return NextResponse.json({ error: "مسار حفظ غير صالح." }, { status: 400, headers: NO_STORE });
  }
  await writeFile(destination, buffer);

  const url = `/uploads/${fileName}`;
  const cleanName = sanitizeText(file.name || fileName, { maxLength: 200 }) || fileName;
  const id = await addMedia(
    {
      url,
      name: cleanName,
      mime: file.type,
      size: buffer.length,
      provider: "local",
      providerId: fileName,
      resourceType: file.type.startsWith("image/") ? "image" : "raw",
    },
    user
  );

  return NextResponse.json(
    { ok: true, id, url, name: cleanName, mime: file.type, size: buffer.length },
    { headers: NO_STORE }
  );
}
