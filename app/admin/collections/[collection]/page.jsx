import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import { countUnread, listEntries } from "../../../../lib/cms/repo";
import { COLLECTIONS, CONTENT_COLLECTIONS } from "../../../../lib/cms/schema";
import { AdminShell } from "../../../../components/admin/AdminShell";
import { EntryListClient } from "../../../../components/admin/EntryListClient";

export const dynamic = "force-dynamic";

const PREVIEW_PREFIX = {
  projects: "/project/",
  articles: "/article/",
};

export default async function AdminCollectionListPage({ params }) {
  const user = await requireUser();
  const { collection } = await params;
  if (!CONTENT_COLLECTIONS.includes(collection)) notFound();

  const def = COLLECTIONS[collection];
  const [entries, unread] = await Promise.all([listEntries(collection), countUnread()]);

  return (
    <AdminShell user={user} title={def.label} unreadCount={unread}>
      {collection === "videos" && (
        <div className="adm-alert info">
          تعرض صفحة الفيديو روابط من يوتيوب فقط — لا يتم رفع ملفات فيديو إلى الموقع. تُؤخذ الصورة المصغّرة تلقائيًا من يوتيوب إن لم تختر صورة مخصّصة.
        </div>
      )}
      <EntryListClient
        collection={collection}
        entries={entries}
        basePath={`/admin/collections/${collection}/`}
        previewPrefix={PREVIEW_PREFIX[collection] || ""}
      />
    </AdminShell>
  );
}
