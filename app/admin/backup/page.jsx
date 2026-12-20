import { redirect } from "next/navigation";
import { requireUser } from "../../../lib/auth";
import { countUnread, listDeleted } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { BackupManager } from "../../../components/admin/BackupManager";

export const dynamic = "force-dynamic";

export default async function AdminBackupPage() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/admin/");

  const [deletedItems, unread] = await Promise.all([listDeleted(), countUnread()]);

  return (
    <AdminShell user={user} title="النسخ الاحتياطي وسلة المحذوفات" unreadCount={unread}>
      <BackupManager deletedItems={deletedItems} />
    </AdminShell>
  );
}
