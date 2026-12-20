import { notFound } from "next/navigation";
import { requireUser } from "../../../../../lib/auth";
import { countUnread, getEntry, listEntries, listRevisions } from "../../../../../lib/cms/repo";
import { COLLECTIONS, CONTENT_COLLECTIONS } from "../../../../../lib/cms/schema";
import { AdminShell } from "../../../../../components/admin/AdminShell";
import { EntryEditorClient } from "../../../../../components/admin/EntryEditorClient";

export const dynamic = "force-dynamic";

export default async function AdminCollectionEditPage({ params }) {
  const user = await requireUser();
  const { collection, id } = await params;
  if (!CONTENT_COLLECTIONS.includes(collection)) notFound();

  const def = COLLECTIONS[collection];
  const isNew = id === "new";
  const numId = Number(id);
  if (!isNew && (!Number.isInteger(numId) || numId <= 0)) notFound();

  const [entry, categories, pages, unread, revisions] = await Promise.all([
    isNew ? Promise.resolve(null) : getEntry(numId),
    listEntries("categories"),
    listEntries("pages"),
    countUnread(),
    isNew ? Promise.resolve([]) : listRevisions("entry", numId),
  ]);

  if (!isNew && (!entry || entry.collection !== collection)) notFound();

  const categoryOptions = {};
  for (const cat of categories) {
    const group = cat.data?.group;
    if (!group) continue;
    (categoryOptions[group] ||= []).push({
      key: cat.slug,
      title: cat.data?.title || cat.slug,
    });
  }

  const pageLinks = pages.map((p) => ({
    href: p.slug === "home" ? "/" : `/${p.slug}/`,
    label: p.data?.title || p.slug,
  }));

  return (
    <AdminShell
      user={user}
      title={isNew ? `إضافة ${def.singular}` : `تعديل ${def.singular}: ${entry.data?.title || entry.slug}`}
      unreadCount={unread}
    >
      <EntryEditorClient
        collection={collection}
        entry={entry}
        basePath={`/admin/collections/${collection}/`}
        categoryOptions={categoryOptions}
        pageLinks={pageLinks}
        revisions={revisions}
      />
    </AdminShell>
  );
}
