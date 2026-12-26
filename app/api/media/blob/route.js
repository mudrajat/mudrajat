import { NextResponse } from "next/server";
import { handleUpload } from "@vercel/blob/client";
import { getCurrentUser } from "../../../../lib/auth";
import { ALLOWED_TYPES, MAX_FILE_BYTES } from "../../../../lib/media";
import { isPlainObject, readJsonBody, verifySameOrigin } from "../../../../lib/security";

const NO_STORE = { "Cache-Control": "no-store, private" };

export async function POST(request) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return NextResponse.json(
      { error: "Vercel Blob غير مهيأ (BLOB_READ_WRITE_TOKEN)." },
      { status: 400, headers: NO_STORE }
    );
  }

  const parsed = await readJsonBody(request, 32_768);
  if (parsed.error) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status, headers: NO_STORE });
  }
  const body = parsed.data;
  if (!isPlainObject(body)) {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400, headers: NO_STORE });
  }

  // Client token generation requests come from the admin browser and must be same-origin + authenticated.
  // Signed Vercel upload-completed callbacks are authenticated by HMAC signature inside handleUpload.
  if (body.type !== "blob.upload-completed") {
    if (!verifySameOrigin(request)) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
    }
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
    }
  }

  try {
    const jsonResponse = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        const user = await getCurrentUser();
        if (!user) throw new Error("Unauthorized");
        return {
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: MAX_FILE_BYTES,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {
        // Media row is registered right after client upload via POST /api/media/
      },
    });
    return NextResponse.json(jsonResponse, { headers: NO_STORE });
  } catch (error) {
    if (error?.message === "Unauthorized") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
    }
    console.error("Vercel Blob upload error:", error);
    return NextResponse.json({ error: "فشل رفع الملف." }, { status: 400, headers: NO_STORE });
  }
}
