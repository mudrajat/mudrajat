import { notFound } from "next/navigation";
import { getSettings, getMenus, getCollection, getPage } from "../../lib/content";
import { HomeContent } from "../../components/HomeContent";

export const revalidate = 60;

export default async function Home() {
  const [page, settings, menus, programs, projects, articles, resources, fieldReports, videos, gallery] =
    await Promise.all([
      getPage("home"),
      getSettings(),
      getMenus(),
      getCollection("programs"),
      getCollection("projects"),
      getCollection("articles"),
      getCollection("resources"),
      getCollection("fieldReports"),
      getCollection("videos"),
      getCollection("gallery"),
    ]);

  if (!page) notFound();

  return (
    <HomeContent
      page={page}
      settings={settings}
      menus={menus}
      programs={programs}
      projects={projects}
      articles={articles}
      resources={resources}
      fieldReports={fieldReports}
      videos={videos}
      gallery={gallery}
    />
  );
}
