import { notFound } from "next/navigation";
import { requireUser } from "../../../../lib/auth";
import { countUnread, getEntry, listEntries, listRevisions } from "../../../../lib/cms/repo";
import { AdminShell } from "../../../../components/admin/AdminShell";
import { EntryEditorClient } from "../../../../components/admin/EntryEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminPageEditPage({ params }) {
  const user = await requireUser();
  const { id } = await params;
  const isNew = id === "new";
  const numId = Number(id);
  if (!isNew && (!Number.isInteger(numId) || numId <= 0)) notFound();

  const [entry, pages, unread, revisions] = await Promise.all([
    isNew ? Promise.resolve(null) : getEntry(numId),
    listEntries("pages"),
    countUnread(),
    isNew ? Promise.resolve([]) : listRevisions("entry", numId),
  ]);

  if (!isNew && (!entry || entry.collection !== "pages")) notFound();

  const pageLinks = pages.map((p) => ({
    href: p.slug === "home" ? "/" : `/${p.slug}/`,
    label: p.data?.title || p.slug,
  }));

  return (
    <AdminShell
      user={user}
      title={isNew ? "إنشاء صفحة جديدة" : `تعديل صفحة: ${entry.data?.title || entry.slug}`}
      unreadCount={unread}
    >
      <EntryEditorClient
        collection="pages"
        entry={entry}
        basePath="/admin/pages/"
        pageLinks={pageLinks}
        revisions={revisions}
      />
    </AdminShell>
  );
}
