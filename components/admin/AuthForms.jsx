"use client";
import { useActionState } from "react";
import { loginAction, setupAdminAction } from "../../lib/cms/actions";
import { BrandMark } from "../BrandLogo";

export function LoginForm({ nextPath = "/admin/" }) {
  const [state, formAction, pending] = useActionState(loginAction, null);

  return (
    <div className="adm-auth-page">
      <div className="adm-auth-card">
        <div className="adm-auth-brand">
          <BrandMark tone="dark" />
          <div>
            <strong>مؤسسة مُدرجات للتنمية</strong>
            <div className="adm-help" style={{ margin: 0 }}>
              لوحة إدارة المحتوى
            </div>
          </div>
        </div>
        <h1>تسجيل الدخول</h1>
        <p className="adm-auth-sub">هذه اللوحة مخصّصة لفريق المؤسسة المصرّح له فقط.</p>

        {state?.error && <div className="adm-alert error">{state.error}</div>}

        <form action={formAction}>
          <input type="hidden" name="next" value={nextPath} />
          <div className="adm-field">
            <label className="adm-label">البريد الإلكتروني</label>
            <input type="email" name="email" dir="ltr" required autoComplete="email" className="adm-input" />
          </div>
          <div className="adm-field">
            <label className="adm-label">كلمة المرور</label>
            <input
              type="password"
              name="password"
              dir="ltr"
              required
              autoComplete="current-password"
              className="adm-input"
            />
          </div>
          <button type="submit" className="adm-btn primary" style={{ width: "100%" }} disabled={pending}>
            {pending ? "جاري الدخول..." : "دخول إلى لوحة التحكم"}
          </button>
        </form>

        <p className="adm-help" style={{ marginTop: 18, textAlign: "center" }}>
          <a href="/" style={{ textDecoration: "underline" }}>
            العودة إلى الموقع الرئيسي
          </a>
        </p>
      </div>
    </div>
  );
}

export function SetupForm({ requiresToken = false }) {
  const [state, formAction, pending] = useActionState(setupAdminAction, null);

  return (
    <div className="adm-auth-page">
      <div className="adm-auth-card">
        <div className="adm-auth-brand">
          <BrandMark tone="dark" />
          <div>
            <strong>مؤسسة مُدرجات للتنمية</strong>
            <div className="adm-help" style={{ margin: 0 }}>
              الإعداد الأولي لنظام إدارة المحتوى
            </div>
          </div>
        </div>
        <h1>إنشاء حساب مدير النظام</h1>
        <p className="adm-auth-sub">
          تظهر هذه الشاشة مرة واحدة فقط عند أول تشغيل لإنشاء حساب المدير الأول.
        </p>

        {state?.error && <div className="adm-alert error">{state.error}</div>}

        <form action={formAction}>
          {requiresToken && (
            <div className="adm-field">
              <label className="adm-label">رمز الإعداد السري (ADMIN_SETUP_TOKEN)</label>
              <input type="password" name="setupToken" dir="ltr" required className="adm-input" />
            </div>
          )}
          <div className="adm-field">
            <label className="adm-label">اسم المدير</label>
            <input type="text" name="name" required className="adm-input" placeholder="مثال: مدير الموقع" />
          </div>
          <div className="adm-field">
            <label className="adm-label">البريد الإلكتروني</label>
            <input type="email" name="email" dir="ltr" required className="adm-input" />
          </div>
          <div className="adm-field">
            <label className="adm-label">كلمة المرور (10 أحرف على الأقل)</label>
            <input type="password" name="password" dir="ltr" required minLength={10} className="adm-input" />
          </div>
          <div className="adm-field">
            <label className="adm-label">تأكيد كلمة المرور</label>
            <input type="password" name="confirm" dir="ltr" required minLength={10} className="adm-input" />
          </div>
          <button type="submit" className="adm-btn primary" style={{ width: "100%" }} disabled={pending}>
            {pending ? "جاري إنشاء الحساب..." : "إنشاء حساب المدير والبدء"}
          </button>
        </form>
      </div>
    </div>
  );
}

export function SetupTokenRequiredNotice({ minLength = 16 }) {
  return (
    <div className="adm-auth-page">
      <div className="adm-auth-card" style={{ maxWidth: 540 }}>
        <div className="adm-auth-brand">
          <BrandMark tone="dark" />
          <div>
            <strong>مؤسسة مُدرجات للتنمية</strong>
            <div className="adm-help" style={{ margin: 0 }}>
              حماية الإعداد الأولي على الاستضافة السحابية
            </div>
          </div>
        </div>
        <h1>مطلوب ضبط رمز الإعداد السري</h1>
        <p className="adm-auth-sub">
          لحماية لوحة التحكم من استحواذ أي زائر على حساب المدير الأول قبل تفعيله، يجب ضبط متغير البيئة{" "}
          <code>ADMIN_SETUP_TOKEN</code> (بطول {minLength} حرفًا عشوائيًا على الأقل) في إعدادات الاستضافة ثم إعادة النشر.
        </p>
        <div className="adm-alert info" dir="ltr" style={{ fontSize: 13 }}>
          ADMIN_SETUP_TOKEN=&lt;random-token-at-least-{minLength}-chars&gt;
        </div>
        <a href="/" className="adm-btn primary" style={{ width: "100%" }}>
          العودة إلى الموقع الرئيسي
        </a>
      </div>
    </div>
  );
}
