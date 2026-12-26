import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { addMedia, listMedia } from "../../../lib/cms/repo";
import { MAX_FILE_BYTES, publicMediaConfig, validateMediaRegistration } from "../../../lib/media";
import { isPlainObject, readJsonBody, sanitizeText, UserFacingError, verifySameOrigin } from "../../../lib/security";
import { safeSrc } from "../../../lib/utils";

const NO_STORE = { "Cache-Control": "no-store, private" };

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });
  const items = await listMedia();
  return NextResponse.json({ items, config: publicMediaConfig() }, { headers: NO_STORE });
}

export async function POST(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });

  const parsed = await readJsonBody(request, 16_384);
  if (parsed.error) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status, headers: NO_STORE });
  }
  const body = parsed.data;
  if (!isPlainObject(body)) {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400, headers: NO_STORE });
  }

  const url = safeSrc(body.url);
  if (!url) return NextResponse.json({ error: "الرابط غير صالح." }, { status: 400, headers: NO_STORE });

  let validated;
  try {
    validated = validateMediaRegistration({
      url,
      provider: typeof body.provider === "string" ? body.provider : "external",
      providerId: typeof body.providerId === "string" ? body.providerId : null,
      resourceType: typeof body.resourceType === "string" ? body.resourceType : null,
    });
  } catch (error) {
    const message = error instanceof UserFacingError ? error.message : "بيانات الملف غير صالحة.";
    return NextResponse.json({ error: message }, { status: 400, headers: NO_STORE });
  }

  const rawSize = Number(body.size || 0);
  const size = Number.isFinite(rawSize) && rawSize >= 0 ? Math.min(Math.floor(rawSize), MAX_FILE_BYTES) : 0;

  const id = await addMedia(
    {
      url,
      name: sanitizeText(body.name || url.split("/").pop() || "file", { maxLength: 200 }) || "file",
      mime: sanitizeText(body.mime || "", { maxLength: 100 }),
      size,
      provider: validated.provider,
      providerId: validated.providerId,
      resourceType: validated.resourceType,
    },
    user
  );

  return NextResponse.json({ ok: true, id, url }, { headers: NO_STORE });
}
