"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { BrandMark } from "../BrandLogo";
import { logoutAction } from "../../lib/cms/actions";

const CONTENT_LINKS = [
  ["/admin/collections/programs/", "البرامج"],
  ["/admin/collections/projects/", "المشاريع"],
  ["/admin/collections/articles/", "الأخبار"],
  ["/admin/collections/resources/", "المعرفة والوثائق"],
  ["/admin/collections/fieldReports/", "التقارير الميدانية"],
  ["/admin/collections/videos/", "الفيديو (يوتيوب)"],
  ["/admin/collections/gallery/", "معرض الصور"],
  ["/admin/collections/categories/", "التصنيفات"],
];

export function AdminShell({ user, title, unreadCount = 0, actions = null, children }) {
  const pathname = usePathname() || "/admin/";
  const [open, setOpen] = useState(false);

  const isActive = (href) => {
    if (href === "/admin/") return pathname === "/admin" || pathname === "/admin/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <div className="adm-shell">
      <aside className={"adm-sidebar" + (open ? " is-open" : "")}>
        <div className="adm-side-head">
          <a href="/admin/" className="adm-side-brand" onClick={() => setOpen(false)}>
            <BrandMark tone="light" />
            <span>مُدرجات CMS</span>
          </a>
          <button
            type="button"
            className="adm-mobile-btn"
            style={{ background: "transparent", color: "#fff", borderColor: "rgba(255,255,255,0.2)" }}
            onClick={() => setOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="adm-side-group">
          <a
            href="/admin/"
            className={"adm-nav-link" + (isActive("/admin/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>نظرة عامة</span>
          </a>
          <a
            href="/admin/menus/"
            className={"adm-nav-link" + (isActive("/admin/menus/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>القوائم والتنقّل</span>
          </a>
          <a
            href="/admin/pages/"
            className={"adm-nav-link" + (isActive("/admin/pages/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>الصفحات والكتل</span>
          </a>
        </div>

        <div className="adm-side-group">
          <div className="adm-side-label">المحتوى</div>
          {CONTENT_LINKS.map(([href, label]) => (
            <a
              key={href}
              href={href}
              className={"adm-nav-link" + (isActive(href) ? " is-active" : "")}
              onClick={() => setOpen(false)}
            >
              <span>{label}</span>
            </a>
          ))}
        </div>

        <div className="adm-side-group">
          <div className="adm-side-label">التخصيص والوسائط</div>
          {user?.role === "admin" && (
            <a
              href="/admin/settings/"
              className={"adm-nav-link" + (isActive("/admin/settings/") ? " is-active" : "")}
              onClick={() => setOpen(false)}
            >
              <span>إعدادات الموقع والشرائح</span>
            </a>
          )}
          <a
            href="/admin/texts/"
            className={"adm-nav-link" + (isActive("/admin/texts/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>نصوص الواجهة (AR/EN)</span>
          </a>
          <a
            href="/admin/media/"
            className={"adm-nav-link" + (isActive("/admin/media/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>مكتبة الوسائط</span>
          </a>
        </div>

        <div className="adm-side-group">
          <div className="adm-side-label">الإدارة</div>
          <a
            href="/admin/submissions/"
            className={"adm-nav-link" + (isActive("/admin/submissions/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>صندوق الرسائل</span>
            {unreadCount > 0 && <span className="adm-badge">{unreadCount}</span>}
          </a>
          {user?.role === "admin" && (
            <>
              <a
                href="/admin/users/"
                className={"adm-nav-link" + (isActive("/admin/users/") ? " is-active" : "")}
                onClick={() => setOpen(false)}
              >
                <span>فريق العمل والصلاحيات</span>
              </a>
              <a
                href="/admin/backup/"
                className={"adm-nav-link" + (isActive("/admin/backup/") ? " is-active" : "")}
                onClick={() => setOpen(false)}
              >
                <span>النسخ الاحتياطي والمحذوفات</span>
              </a>
            </>
          )}
          <a
            href="/admin/account/"
            className={"adm-nav-link" + (isActive("/admin/account/") ? " is-active" : "")}
            onClick={() => setOpen(false)}
          >
            <span>حسابي وكلمة المرور</span>
          </a>
        </div>

        <div className="adm-side-foot">
          <div className="adm-user-box">
            <strong>{user?.name || user?.email}</strong>
            <span>{user?.role === "admin" ? "مدير النظام" : "محرّر محتوى"}</span>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="adm-btn sm" style={{ width: "100%" }}>
              تسجيل الخروج
            </button>
          </form>
        </div>
      </aside>

      <div className="adm-main">
        <header className="adm-topbar">
          <div className="adm-topbar-title">
            <button type="button" className="adm-mobile-btn" onClick={() => setOpen(true)}>
              ☰
            </button>
            <h1>{title}</h1>
          </div>
          <div className="adm-topbar-actions">
            {actions}
            <a href="/" target="_blank" rel="noopener noreferrer" className="adm-btn sm">
              معاينة الموقع ↗
            </a>
          </div>
        </header>

        <div className="adm-content">{children}</div>
      </div>
    </div>
  );
}
