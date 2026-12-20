import { redirect } from "next/navigation";
import { countUsers } from "../../../lib/auth";
import { isDatabaseConfigured } from "../../../lib/cms/db";
import { SetupForm } from "../../../components/admin/AuthForms";
import { DbSetupNotice } from "../../../components/admin/DbSetupNotice";

export const dynamic = "force-dynamic";

export default async function AdminSetupPage() {
  if (!isDatabaseConfigured()) return <DbSetupNotice />;
  const totalUsers = await countUsers();
  if (totalUsers > 0) redirect("/admin/login/");
  return <SetupForm requiresToken={Boolean(process.env.ADMIN_SETUP_TOKEN)} />;
}
