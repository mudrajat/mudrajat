import { requireUser } from "../../../lib/auth";
import { countUnread, listMedia } from "../../../lib/cms/repo";
import { publicMediaConfig } from "../../../lib/media";
import { AdminShell } from "../../../components/admin/AdminShell";
import { MediaManager } from "../../../components/admin/MediaManager";

export const dynamic = "force-dynamic";

export default async function AdminMediaPage() {
  const user = await requireUser();
  const [items, unread] = await Promise.all([listMedia(), countUnread()]);

  return (
    <AdminShell user={user} title="مكتبة الوسائط" unreadCount={unread}>
      <MediaManager initialItems={items} config={publicMediaConfig()} />
    </AdminShell>
  );
}
