import { redirect } from "next/navigation";
import { countUsers, getCurrentUser } from "../../../lib/auth";
import { LoginForm } from "../../../components/admin/AuthForms";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({ searchParams }) {
  const [user, totalUsers] = await Promise.all([getCurrentUser(), countUsers()]);
  if (totalUsers === 0) redirect("/admin/setup/");
  if (user) redirect("/admin/");

  const sp = await searchParams;
  const nextPath = typeof sp?.next === "string" && sp.next.startsWith("/admin") ? sp.next : "/admin/";
  return <LoginForm nextPath={nextPath} />;
}
