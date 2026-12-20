import { notFound } from "next/navigation";
import {
  getCategories,
  getCollection,
  getPage,
  getSectionLinks,
  getSettings,
} from "../../../lib/content";
import { ContentRenderer } from "../../../components/ContentRenderer";
import Missing from "../not-found";

export const revalidate = 60;
const detailTypes = { project: "projects", article: "articles" };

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

  const detailType = Object.hasOwn(detailTypes, path[0]) ? path[0] : null;
  const [
    page,
    settings,
    sectionLinks,
    resourceCategories,
    articleCategories,
    programs,
    projects,
    resources,
    articles,
    fieldReports,
    videos,
    gallery,
  ] = await Promise.all([
    recordFor(path),
    getSettings(),
    detailType ? Promise.resolve([]) : getSectionLinks(path[0]),
    getCategories("resources"),
    getCategories("articles"),
    getCollection("programs"),
    getCollection("projects"),
    getCollection("resources"),
    getCollection("articles"),
    getCollection("fieldReports"),
    getCollection("videos"),
    getCollection("gallery"),
  ]);

  if (!page) notFound();

  return (
    <ContentRenderer
      page={page}
      settings={settings}
      detailType={detailType}
      sectionLinks={sectionLinks}
      resourceCategories={resourceCategories}
      articleCategories={articleCategories}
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
