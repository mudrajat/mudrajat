import { notFound } from "next/navigation";
import { getCollection, getSettings, getPage } from "../../lib/content";
import { ContentRenderer } from "../../components/ContentRenderer";
import Missing from "../not-found";

export const revalidate = 60;
const detailTypes = { project: "projects", article: "articles" };

export async function generateStaticParams() {
  const [pages, projects, articles] = await Promise.all(
    ["pages", "projects", "articles"].map((name) => getCollection(name))
  );
  return [
    ...pages.filter((p) => p.slug !== "home").map((p) => ({ path: [p.slug] })),
    ...Object.entries({ project: projects, article: articles }).flatMap(([type, records]) =>
      records.length ? [{ path: [type] }, ...records.map((r) => ({ path: [type, r.slug] }))] : []
    ),
    { path: ["missing"] },
  ];
}

async function recordFor(path) {
  const [type, slug] = path;
  if (Object.hasOwn(detailTypes, type) && path.length <= 2) {
    const list = await getCollection(detailTypes[type]);
    return slug ? list.find((item) => item.slug === slug) : list[0];
  }
  if (path.length === 1 && type !== "home") return getPage(type);
}

export async function generateMetadata({ params }) {
  const record = await recordFor((await params).path);
  return { title: record?.title || "صفحة غير موجودة", description: record?.summary };
}

export default async function ContentPage({ params }) {
  const { path } = await params;
  if (path.length === 1 && path[0] === "missing") return <Missing />;

  const [page, settings, programs, projects, resources, articles, fieldReports, videos, gallery] =
    await Promise.all([
      recordFor(path),
      getSettings(),
      getCollection("programs"),
      getCollection("projects"),
      getCollection("resources"),
      getCollection("articles"),
      getCollection("fieldReports"),
      getCollection("videos"),
      getCollection("gallery"),
    ]);

  if (!page) notFound();
  const detailType = Object.hasOwn(detailTypes, path[0]) ? path[0] : null;

  return (
    <ContentRenderer
      page={page}
      settings={settings}
      detailType={detailType}
      programs={programs}
      projects={projects}
      resources={resources}
      articles={articles}
      fieldReports={fieldReports}
      videos={videos}
      gallery={gallery}
    />
  );
}
