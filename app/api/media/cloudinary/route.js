import { NextResponse } from "next/server";
import { getCurrentUser } from "../../../../lib/auth";
import { signCloudinaryUpload } from "../../../../lib/media";

export async function POST() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    return NextResponse.json(signCloudinaryUpload());
  } catch (error) {
    return NextResponse.json({ error: error.message || "Cloudinary غير مهيأ." }, { status: 400 });
  }
}
