import { requireUser } from "../../../lib/auth";
import { countUnread } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { AccountForm } from "../../../components/admin/AccountForm";

export const dynamic = "force-dynamic";

export default async function AdminAccountPage() {
  const user = await requireUser();
  const unread = await countUnread();

  return (
    <AdminShell user={user} title="حسابي وكلمة المرور" unreadCount={unread}>
      <AccountForm user={user} />
    </AdminShell>
  );
}
