import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { getMedia, removeMedia } from "../../../../lib/cms/repo";
import { deleteStoredFile } from "../../../../lib/media";
import { verifySameOrigin } from "../../../../lib/security";

const NO_STORE = { "Cache-Control": "no-store, private" };

export async function DELETE(request, { params }) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403, headers: NO_STORE });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401, headers: NO_STORE });

  const { id } = await params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "معرّف غير صالح." }, { status: 400, headers: NO_STORE });
  }
  const item = await getMedia(numId);
  if (!item) return NextResponse.json({ error: "الملف غير موجود." }, { status: 404, headers: NO_STORE });

  await deleteStoredFile(item);
  await removeMedia(item.id);
  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
