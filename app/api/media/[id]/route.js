import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { getMedia, removeMedia } from "../../../../lib/cms/repo";
import { deleteStoredFile } from "../../../../lib/media";

export async function DELETE(_request, { params }) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { id } = await params;
  const numId = Number(id);
  if (!Number.isInteger(numId) || numId <= 0) {
    return NextResponse.json({ error: "معرّف غير صالح." }, { status: 400 });
  }
  const item = await getMedia(numId);
  if (!item) return NextResponse.json({ error: "الملف غير موجود." }, { status: 404 });

  await deleteStoredFile(item);
  await removeMedia(item.id);
  return NextResponse.json({ ok: true });
}
