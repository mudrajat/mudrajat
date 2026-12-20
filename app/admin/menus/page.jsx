import { requireUser } from "../../../lib/auth";
import { countUnread, getKV, listEntries, listRevisions } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { MenusEditor } from "../../../components/admin/MenusEditor";

export const dynamic = "force-dynamic";

export default async function AdminMenusPage() {
  const user = await requireUser();
  const [menus, pages, unread, revisions] = await Promise.all([
    getKV("menus", { header: [], footer: [], joinCards: [] }),
    listEntries("pages"),
    countUnread(),
    listRevisions("kv", "menus"),
  ]);

  const pageLinks = pages.map((p) => ({
    href: p.slug === "home" ? "/" : `/${p.slug}/`,
    label: p.data?.title || p.slug,
    labelEn: p.data?.titleEn || p.data?.title || p.slug,
  }));

  return (
    <AdminShell user={user} title="إدارة القوائم والتنقّل" unreadCount={unread}>
      <MenusEditor initialMenus={menus} pageLinks={pageLinks} revisions={revisions} />
    </AdminShell>
  );
}
