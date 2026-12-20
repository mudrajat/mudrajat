import { requireUser } from "../../lib/auth";
import { countEntries, countUnread, recentActivity } from "../../lib/cms/repo";
import { COLLECTIONS } from "../../lib/cms/schema";
import { publicMediaConfig } from "../../lib/media";
import { AdminShell } from "../../components/admin/AdminShell";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const user = await requireUser();
  const [counts, unread, recent] = await Promise.all([
    countEntries(),
    countUnread(),
    recentActivity(8),
  ]);
  const mediaCfg = publicMediaConfig();
  const usingCloudDb = Boolean(process.env.DATABASE_URL || process.env.TURSO_DATABASE_URL);

  const stats = [
    ["الصفحات", counts.pages || 0, "/admin/pages/"],
    ["البرامج", counts.programs || 0, "/admin/collections/programs/"],
    ["المشاريع", counts.projects || 0, "/admin/collections/projects/"],
    ["الأخبار", counts.articles || 0, "/admin/collections/articles/"],
    ["المعرفة والوثائق", counts.resources || 0, "/admin/collections/resources/"],
    ["التقارير الميدانية", counts.fieldReports || 0, "/admin/collections/fieldReports/"],
    ["الفيديو (يوتيوب)", counts.videos || 0, "/admin/collections/videos/"],
    ["معرض الصور", counts.gallery || 0, "/admin/collections/gallery/"],
    ["رسائل غير مقروءة", unread, "/admin/submissions/"],
  ];

  return (
    <AdminShell user={user} title="نظرة عامة" unreadCount={unread}>
      <div className="adm-stats">
        {stats.map(([label, num, href]) => (
          <a key={label} href={href} className="adm-stat">
            <span className="adm-stat-num">{num}</span>
            <span className="adm-stat-label">{label}</span>
          </a>
        ))}
      </div>

      <div className="adm-grid-2">
        <div className="adm-card">
          <div className="adm-card-head">
            <h2>إجراءات سريعة</h2>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a href="/admin/pages/new/" className="adm-btn primary">
              + إنشاء صفحة جديدة
            </a>
            <a href="/admin/menus/" className="adm-btn">
              تعديل القوائم والمنسدلة
            </a>
            <a href="/admin/collections/videos/new/" className="adm-btn">
              + إضافة فيديو يوتيوب
            </a>
            <a href="/admin/collections/projects/new/" className="adm-btn">
              + إضافة مشروع
            </a>
            <a href="/admin/media/" className="adm-btn">
              مكتبة الوسائط
            </a>
            {user.role === "admin" && (
              <a href="/admin/settings/" className="adm-btn">
                إعدادات الموقع والشرائح
              </a>
            )}
          </div>
        </div>

        <div className="adm-card">
          <div className="adm-card-head">
            <h2>حالة النظام والتخزين</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>قاعدة البيانات:</span>
              <span className="adm-pill ok">
                {usingCloudDb ? "Turso / LibSQL السحابية" : "SQLite محلي (data/mudrajat.db)"}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>تخزين الصور والملفات:</span>
              <span className={"adm-pill " + (mediaCfg.provider === "none" ? "danger" : "ok")}>
                {mediaCfg.provider === "cloudinary"
                  ? "Cloudinary Free"
                  : mediaCfg.provider === "blob"
                  ? "Vercel Blob"
                  : mediaCfg.provider === "local"
                  ? "تخزين محلي (public/uploads)"
                  : "غير مهيأ"}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span>الفيديوهات:</span>
              <span className="adm-pill gold">روابط يوتيوب فقط (بدون رفع)</span>
            </div>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>آخر التعديلات</h2>
        </div>
        {recent.length === 0 ? (
          <p className="adm-help">لا توجد تعديلات بعد.</p>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>القسم</th>
                  <th>العنوان</th>
                  <th>آخر تحديث</th>
                  <th>فتح</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((row) => {
                  const href =
                    row.collection === "pages"
                      ? `/admin/pages/${row.id}/`
                      : `/admin/collections/${row.collection}/${row.id}/`;
                  return (
                    <tr key={row.id}>
                      <td>{COLLECTIONS[row.collection]?.label || row.collection}</td>
                      <td>
                        <strong>{row.title}</strong>
                      </td>
                      <td dir="ltr">{new Date(row.updatedAt).toLocaleString("ar-YE")}</td>
                      <td>
                        <a href={href} className="adm-btn sm">
                          تعديل
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
