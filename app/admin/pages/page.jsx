import { requireUser } from "../../../lib/auth";
import { countUnread, listEntries } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { EntryListClient } from "../../../components/admin/EntryListClient";

export const dynamic = "force-dynamic";

export default async function AdminPagesListPage() {
  const user = await requireUser();
  const [pages, unread] = await Promise.all([listEntries("pages"), countUnread()]);

  return (
    <AdminShell user={user} title="الصفحات والكتل" unreadCount={unread}>
      <EntryListClient collection="pages" entries={pages} basePath="/admin/pages/" />
    </AdminShell>
  );
}
