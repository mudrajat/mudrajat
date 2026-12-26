import { NextResponse } from "next/server";
import { addSubmission } from "../../../lib/cms/repo";
import { clientIp, isValidEmail, normaliseEmail, rateLimit } from "../../../lib/auth";
import { isPlainObject, readJsonBody, sanitizeText, verifySameOrigin } from "../../../lib/security";

const NO_STORE = { "Cache-Control": "no-store, private" };

export async function POST(request) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "طلب غير مسموح." }, { status: 403, headers: NO_STORE });
  }

  const ip = await clientIp();
  const allowed = await rateLimit(`submit:${ip}`, 8, 10 * 60_000);
  if (!allowed) {
    return NextResponse.json(
      { error: "تم إرسال عدة رسائل مؤخرًا. يرجى المحاولة بعد قليل." },
      { status: 429, headers: NO_STORE }
    );
  }

  const parsed = await readJsonBody(request, 16_384);
  if (parsed.error) {
    return NextResponse.json({ error: parsed.error }, { status: parsed.status, headers: NO_STORE });
  }
  const body = parsed.data;
  if (!isPlainObject(body)) {
    return NextResponse.json({ error: "طلب غير صالح." }, { status: 400, headers: NO_STORE });
  }

  // Honeypot anti-spam field
  if (body.website) {
    return NextResponse.json({ ok: true }, { headers: NO_STORE });
  }

  const kind = body.kind === "join" ? "join" : "contact";
  const name = sanitizeText(body.name, { maxLength: 120 });
  const email = normaliseEmail(body.email);
  const message = sanitizeText(body.message, { multiline: true, maxLength: 5000 });
  const consent = Boolean(body.consent);

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "يرجى إدخال الاسم الكامل." }, { status: 400, headers: NO_STORE });
  }
  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "يرجى إدخال بريد إلكتروني صحيح." }, { status: 400, headers: NO_STORE });
  }
  if (message.length < 5 || message.length > 5000) {
    return NextResponse.json({ error: "يرجى كتابة الرسالة (5 أحرف على الأقل)." }, { status: 400, headers: NO_STORE });
  }
  if (!consent) {
    return NextResponse.json({ error: "يرجى الموافقة على سياسة الخصوصية." }, { status: 400, headers: NO_STORE });
  }

  await addSubmission({
    kind,
    name,
    email,
    message,
    meta: {
      locale: body.locale === "en" ? "en" : "ar",
      page: sanitizeText(body.page, { maxLength: 120 }),
    },
  });

  return NextResponse.json({ ok: true }, { headers: NO_STORE });
}
