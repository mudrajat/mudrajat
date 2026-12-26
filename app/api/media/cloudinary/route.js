import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { signCloudinaryUpload } from "../../../../lib/media";
import { isPlainObject, readJsonBody, UserFacingError, verifySameOrigin } from "../../../../lib/security";

const NO_STORE = { "Cache-Control": "no-store, private" };

export async function POST(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });

  let resourceType = "image";
  const contentType = (request.headers.get("content-type") || "").toLowerCase();
  if (contentType.includes("application/json")) {
    const parsed = await readJsonBody(request, 4096);
    if (parsed.error) {
      return NextResponse.json({ error: parsed.error }, { status: parsed.status, headers: NO_STORE });
    }
    if (isPlainObject(parsed.data) && parsed.data.resourceType === "raw") {
      resourceType = "raw";
    }
  }

  try {
    return NextResponse.json(signCloudinaryUpload(resourceType), { headers: NO_STORE });
  } catch (error) {
    const message = error instanceof UserFacingError ? error.message : "Cloudinary غير مهيأ.";
    return NextResponse.json({ error: message }, { status: 400, headers: NO_STORE });
  }
}
