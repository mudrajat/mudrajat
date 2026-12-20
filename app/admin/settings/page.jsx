import { redirect } from "next/navigation";
import { requireUser } from "../../../lib/auth";
import { countUnread, getKV, listEntries, listRevisions } from "../../../lib/cms/repo";
import { AdminShell } from "../../../components/admin/AdminShell";
import { SettingsEditor } from "../../../components/admin/SettingsEditor";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const user = await requireUser();
  if (user.role !== "admin") redirect("/admin/");

  const [settings, pages, unread, revisions] = await Promise.all([
    getKV("settings", {}),
    listEntries("pages"),
    countUnread(),
    listRevisions("kv", "settings"),
  ]);

  const pageLinks = pages.map((p) => ({
    href: p.slug === "home" ? "/" : `/${p.slug}/`,
    label: p.data?.title || p.slug,
  }));

  return (
    <AdminShell user={user} title="إعدادات الموقع والشرائح" unreadCount={unread}>
      <SettingsEditor initialSettings={settings} pageLinks={pageLinks} revisions={revisions} />
    </AdminShell>
  );
}
