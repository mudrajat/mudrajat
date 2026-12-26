import { redirect } from "next/navigation";
import { countUsers } from "../../../lib/auth";
import { isDatabaseConfigured } from "../../../lib/cms/db";
import { isHostedProduction } from "../../../lib/security";
import { SetupForm, SetupTokenRequiredNotice } from "../../../components/admin/AuthForms";
import { DbSetupNotice } from "../../../components/admin/DbSetupNotice";

export const dynamic = "force-dynamic";

const MIN_SETUP_TOKEN_LENGTH = 16;

export default async function AdminSetupPage() {
  if (!isDatabaseConfigured()) return <DbSetupNotice />;
  const totalUsers = await countUsers();
  if (totalUsers > 0) redirect("/admin/login/");

  const setupToken = (process.env.ADMIN_SETUP_TOKEN || "").trim();
  if (isHostedProduction() && setupToken.length < MIN_SETUP_TOKEN_LENGTH) {
    return <SetupTokenRequiredNotice minLength={MIN_SETUP_TOKEN_LENGTH} />;
  }

  return <SetupForm requiresToken={Boolean(setupToken)} />;
}
