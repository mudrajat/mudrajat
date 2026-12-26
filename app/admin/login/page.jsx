import { redirect } from "next/navigation";
import { countUsers, getCurrentUser } from "../../../lib/auth";
import { isDatabaseConfigured } from "../../../lib/cms/db";
import { safeAdminRedirect } from "../../../lib/security";
import { LoginForm } from "../../../components/admin/AuthForms";
import { DbSetupNotice } from "../../../components/admin/DbSetupNotice";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({ searchParams }) {
  if (!isDatabaseConfigured()) return <DbSetupNotice />;
  const [user, totalUsers] = await Promise.all([getCurrentUser(), countUsers()]);
  if (totalUsers === 0) redirect("/admin/setup/");
  if (user) redirect("/admin/");

  const sp = await searchParams;
  const nextPath = safeAdminRedirect(sp?.next, "/admin/");
  return <LoginForm nextPath={nextPath} />;
}
