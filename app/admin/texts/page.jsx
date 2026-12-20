import { requireUser } from "../../../lib/auth";
import { countUnread, getKV } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { TextsEditor } from "../../../components/admin/TextsEditor";

export const dynamic = "force-dynamic";

export default async function AdminTextsPage() {
  const user = await requireUser();
  const [uiOverrides, unread] = await Promise.all([
    getKV("ui", { ar: {}, en: {} }),
    countUnread(),
  ]);

  return (
    <AdminShell user={user} title="نصوص الواجهة (عربي / إنجليزي)" unreadCount={unread}>
      <TextsEditor initialOverrides={uiOverrides} />
    </AdminShell>
  );
}
