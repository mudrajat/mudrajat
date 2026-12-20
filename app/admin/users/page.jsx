import { redirect } from "next/navigation";
import { requireUser } from "../../../lib/auth";
import { query } from "../../../lib/cms/db";
import { countUnread } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { UsersManager } from "../../../components/admin/UsersManager";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/admin/");

  const [res, unread] = await Promise.all([
    query("SELECT id, email, name, role, active, created_at, last_login FROM users ORDER BY id ASC"),
    countUnread(),
  ]);

  const users = res.rows.map((r) => ({
    id: Number(r.id),
    email: r.email,
    name: r.name,
    role: r.role,
    active: Number(r.active) === 1,
    createdAt: r.created_at ? Number(r.created_at) : null,
    lastLogin: r.last_login ? Number(r.last_login) : null,
  }));

  return (
    <AdminShell user={user} title="فريق العمل والصلاحيات" unreadCount={unread}>
      <UsersManager users={users} currentUserId={user.id} />
    </AdminShell>
  );
}
