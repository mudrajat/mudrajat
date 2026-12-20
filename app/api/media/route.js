import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../lib/auth";
import { addMedia, listMedia } from "../../../lib/cms/repo";
import { publicMediaConfig } from "../../../lib/media";
import { safeSrc } from "../../../lib/utils";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const items = await listMedia();
  return NextResponse.json({ items, config: publicMediaConfig() });
}

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  const url = safeSrc(body.url);
  if (!url) return NextResponse.json({ error: "الرابط غير صالح." }, { status: 400 });

  const id = await addMedia(
    {
      url,
      name: String(body.name || url.split("/").pop() || "file").slice(0, 200),
      mime: String(body.mime || "").slice(0, 100),
      size: Number(body.size || 0),
      provider: String(body.provider || "external").slice(0, 40),
      providerId: body.providerId ? String(body.providerId).slice(0, 300) : null,
      resourceType: body.resourceType ? String(body.resourceType).slice(0, 40) : null,
    },
    user
  );

  return NextResponse.json({ ok: true, id, url });
}
