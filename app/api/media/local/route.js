import { NextResponse } from "next/server";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";
import { getCurrentUser } from "../../../../lib/auth";
import { addMedia } from "../../../../lib/cms/repo";
import { ALLOWED_TYPES, MAX_FILE_BYTES, MAX_IMAGE_BYTES, mediaProvider } from "../../../../lib/media";

const EXT_MAP = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/avif": ".avif",
  "image/svg+xml": ".svg",
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
  "application/vnd.ms-excel": ".xls",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
  "application/vnd.ms-powerpoint": ".ppt",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": ".pptx",
};

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  if (mediaProvider() !== "local") {
    return NextResponse.json(
      { error: "الرفع المحلي معطّل في هذه البيئة. استخدم Cloudinary أو Vercel Blob." },
      { status: 400 }
    );
  }

  const formData = await request.formData();
  const file = formData.get("file");
  if (!file || typeof file === "string") {
    return NextResponse.json({ error: "لم يتم اختيار ملف." }, { status: 400 });
  }

  if (!ALLOWED_TYPES.includes(file.type)) {
    return NextResponse.json(
      { error: "نوع الملف غير مدعوم. يُسمح بالصور وملفات PDF والمستندات فقط (الفيديوهات تُضاف بروابط يوتيوب)." },
      { status: 400 }
    );
  }

  const limit = file.type.startsWith("image/") ? MAX_IMAGE_BYTES : MAX_FILE_BYTES;
  if (file.size > limit) {
    return NextResponse.json(
      { error: `حجم الملف يتجاوز الحد المسموح (${Math.round(limit / 1024 / 1024)} MB).` },
      { status: 400 }
    );
  }

  const ext = EXT_MAP[file.type] || "";
  const safeBase = String(file.name || "file")
    .replace(/\.[^.]+$/, "")
    .replace(/[^a-zA-Z0-9_-]/g, "")
    .slice(0, 40) || "file";
  const fileName = `${Date.now()}-${randomBytes(4).toString("hex")}-${safeBase}${ext}`;
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });

  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(uploadsDir, fileName), buffer);

  const url = `/uploads/${fileName}`;
  const id = await addMedia(
    {
      url,
      name: file.name || fileName,
      mime: file.type,
      size: file.size,
      provider: "local",
      providerId: fileName,
      resourceType: file.type.startsWith("image/") ? "image" : "raw",
    },
    user
  );

  return NextResponse.json({ ok: true, id, url, name: file.name || fileName, mime: file.type, size: file.size });
}
