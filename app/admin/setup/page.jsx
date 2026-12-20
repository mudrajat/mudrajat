import { redirect } from "next/navigation";
import { countUsers } from "../../../lib/auth";
import { SetupForm } from "../../../components/admin/AuthForms";

export const dynamic = "force-dynamic";

export default async function AdminSetupPage() {
  const totalUsers = await countUsers();
  if (totalUsers > 0) redirect("/admin/login/");
  return <SetupForm requiresToken={Boolean(process.env.ADMIN_SETUP_TOKEN)} />;
}
