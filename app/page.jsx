import { notFound } from "next/navigation";
import { getSettings, getCollection, getPage } from "../lib/content";
import { HomeContent } from "../components/HomeContent";

export const revalidate = 60;

export default async function Home() {
  const [page, settings, programs, projects, fieldReports, videos, gallery] = await Promise.all([
    getPage("home"),
    getSettings(),
    getCollection("programs"),
    getCollection("projects"),
    getCollection("fieldReports"),
    getCollection("videos"),
    getCollection("gallery"),
  ]);

  if (!page) notFound();

  return (
    <HomeContent
      page={page}
      settings={settings}
      programs={programs}
      projects={projects}
      fieldReports={fieldReports}
      videos={videos}
      gallery={gallery}
    />
  );
}
