import { NextResponse } from "next/server";
import { addSubmission } from "../../../lib/cms/repo";
import { clientIp, isValidEmail, rateLimit } from "../../../lib/auth";

export async function POST(request) {
  const ip = await clientIp();
  const allowed = await rateLimit(`submit:${ip}`, 8, 10 * 60_000);
  if (!allowed) {
    return NextResponse.json(
      { error: "تم إرسال عدة رسائل مؤخرًا. يرجى المحاولة بعد قليل." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400 });
  }

  // Honeypot anti-spam field
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const kind = body.kind === "join" ? "join" : "contact";
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const message = String(body.message || "").trim();
  const consent = Boolean(body.consent);

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "يرجى إدخال الاسم الكامل." }, { status: 400 });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "يرجى إدخال بريد إلكتروني صحيح." }, { status: 400 });
  }
  if (message.length < 5 || message.length > 5000) {
    return NextResponse.json({ error: "يرجى كتابة الرسالة (5 أحرف على الأقل)." }, { status: 400 });
  }
  if (!consent) {
    return NextResponse.json({ error: "يرجى الموافقة على سياسة الخصوصية." }, { status: 400 });
  }

  await addSubmission({
    kind,
    name,
    email,
    message,
    meta: { locale: body.locale === "en" ? "en" : "ar", page: String(body.page || "").slice(0, 120) },
  });

  return NextResponse.json({ ok: true });
}
