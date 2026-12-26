import { BrandMark } from "../BrandLogo";

export function DbSetupNotice() {
  return (
    <div className="adm-auth-page">
      <div className="adm-auth-card" style={{ maxWidth: 560 }}>
        <div className="adm-auth-brand">
          <BrandMark tone="dark" />
          <div>
            <strong>مؤسسة مُدرجات للتنمية</strong>
            <div className="adm-help" style={{ margin: 0 }}>
              تفعيل قاعدة البيانات على الاستضافة السحابية
            </div>
          </div>
        </div>
        <h1>لوحة التحكم بانتظار ربط قاعدة البيانات</h1>
        <p className="adm-auth-sub">
          الموقع العام يعمل الآن بالبيانات الأولية، ولتفعيل لوحة التحكم وحفظ التعديلات على Vercel مجانًا اتبع هذه الخطوات:
        </p>
        <ol style={{ paddingInlineStart: 20, margin: "0 0 18px", fontSize: 14, display: "grid", gap: 8 }}>
          <li>
            أنشئ حسابًا مجانيًا (بدون بطاقة بنكية) على{" "}
            <a href="https://turso.tech" target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", fontWeight: 700 }}>
              turso.tech
            </a>{" "}
            وأنشئ قاعدة بيانات جديدة (مثلًا باسم <code>mudrajat</code>).
          </li>
          <li>
            من إعدادات مشروعك في <strong>Vercel ← Settings ← Environment Variables</strong> أضف المتغيرات التالية:
            <ul style={{ marginTop: 6, direction: "ltr", textAlign: "left" }}>
              <li><code>DATABASE_URL</code> (يبدأ بـ <code>libsql://...</code>)</li>
              <li><code>DATABASE_AUTH_TOKEN</code></li>
              <li><code>ADMIN_SETUP_TOKEN</code> (مطلوب على الاستضافة السحابية — 16 حرفًا عشوائيًا على الأقل لحماية إنشاء أول مدير)</li>
            </ul>
          </li>
          <li>
            أعد النشر (<strong>Redeploy</strong>) من Vercel ثم افتح <code>/admin/setup/</code> لإنشاء حساب المدير الأول.
          </li>
        </ol>
        <a href="/" className="adm-btn primary" style={{ width: "100%" }}>
          العودة إلى الموقع الرئيسي
        </a>
      </div>
    </div>
  );
}
