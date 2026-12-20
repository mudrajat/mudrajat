import { requireUser } from "../../../lib/auth";
import { countUnread, listSubmissions } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { SubmissionsManager } from "../../../components/admin/SubmissionsManager";

export const dynamic = "force-dynamic";

export default async function AdminSubmissionsPage() {
  const user = await requireUser();
  const [items, unread] = await Promise.all([listSubmissions(), countUnread()]);

  return (
    <AdminShell user={user} title="صندوق الرسائل" unreadCount={unread}>
      <SubmissionsManager initial={items} />
    </AdminShell>
  );
}
