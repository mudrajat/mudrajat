import "server-only";
import { cache } from "react";
import { isDatabaseConfigured } from "./cms/db";
import { getKVs, listAllPublished } from "./cms/repo";
import { buildSeed } from "./cms/seed";
import { youtubeThumb, firstSegment } from "./utils";

function siteFromSeed() {
  const seed = buildSeed();
  const byCollection = {};
  for (let i = 0; i < seed.entries.length; i++) {
    const entry = seed.entries[i];
    (byCollection[entry.collection] ||= []).push({
      ...entry.data,
      _id: i + 1,
      slug: entry.slug || "",
      id: entry.slug || String(i + 1),
    });
  }
  return {
    settings: seed.kv.settings || {},
    menus: seed.kv.menus || { header: [], footer: [], joinCards: [] },
    ui: seed.kv.ui || { ar: {}, en: {} },
    collections: byCollection,
  };
}

/** Loads every published document once per request. */
const loadSite = cache(async () => {
  if (!isDatabaseConfigured()) return siteFromSeed();
  const [kv, entries] = await Promise.all([getKVs(["settings", "menus", "ui"]), listAllPublished()]);
  const byCollection = {};
  for (const entry of entries) {
    (byCollection[entry.collection] ||= []).push({
      ...entry.data,
      _id: entry.id,
      slug: entry.slug,
      id: entry.slug || String(entry.id),
    });
  }
  return {
    settings: kv.settings || {},
    menus: kv.menus || { header: [], footer: [], joinCards: [] },
    ui: kv.ui || { ar: {}, en: {} },
    collections: byCollection,
  };
});

export const getSettings = cache(async () => (await loadSite()).settings);
export const getMenus = cache(async () => (await loadSite()).menus);
export const getUiOverrides = cache(async () => (await loadSite()).ui);

export const getCategories = cache(async (group) => {
  const { collections } = await loadSite();
  return (collections.categories || [])
    .filter((c) => c.group === group)
    .map((c) => ({ key: c.slug, title: c.title, titleEn: c.titleEn }));
});

export const getCollection = cache(async (name) => {
  const { collections } = await loadSite();
  const items = collections[name] || [];
  if (name === "gallery") {
    const categories = await getCategories("gallery");
    const labels = Object.fromEntries(categories.map((c) => [c.key, c]));
    return items.map((item) => ({
      ...item,
      categoryLabel: labels[item.category]?.title || item.categoryLabel || "",
      categoryLabelEn: labels[item.category]?.titleEn || item.categoryLabelEn || "",
    }));
  }
  if (name === "videos") {
    return items.map((item) => ({
      ...item,
      youtubeUrl: item.youtubeUrl || item.videoUrl || "",
      poster: item.poster || youtubeThumb(item.youtubeUrl || item.videoUrl) || "",
    }));
  }
  return items;
});

export const getPage = cache(async (slug) => (await getCollection("pages")).find((page) => page.slug === slug));

/** Links shown under a page heading: the dropdown children of the matching header menu item. */
export const getSectionLinks = cache(async (slug) => {
  const menus = await getMenus();
  const item = (menus.header || []).find((entry) => !entry.hidden && firstSegment(entry.href) === slug);
  return (item?.children || []).filter((child) => !child.hidden && child.href);
});

export const getSearchIndex = cache(async () => {
  const [pages, programs, projects, resources, articles, videos, gallery, fieldReports] = await Promise.all(
    ["pages", "programs", "projects", "resources", "articles", "videos", "gallery", "fieldReports"].map((name) =>
      getCollection(name)
    )
  );
  const entry = (kind, href, item, summaryField = "summary") => ({
    kind,
    href,
    title: item.title || "",
    titleEn: item.titleEn || item.title || "",
    summary: item[summaryField] || "",
    summaryEn: item[summaryField + "En"] || item[summaryField] || "",
  });

  return [
    ...pages
      .filter((p) => p.slug !== "home")
      .map((p) => ({
        ...entry("page", "/" + p.slug + "/", p),
        extra: (p.sections || [])
          .filter((s) => !s.hidden)
          .map((s) => [s.title, s.body, s.titleEn, s.bodyEn].filter(Boolean).join(" "))
          .join(" "),
      })),
    ...programs.map((p) => entry("program", "/programs/#" + p.slug, p)),
    ...projects.map((p) => entry("project", "/project/" + encodeURIComponent(p.slug) + "/", p)),
    ...resources.map((r) =>
      entry("resource", r.category === "reports" ? "/about/#governance" : "/knowledge/#" + r.category, r, "description")
    ),
    ...fieldReports.map((r) => entry("report", "/reports/", r)),
    ...videos.map((v) => entry("video", "/videos/", v)),
    ...gallery.map((g) => entry("gallery", "/gallery/", g, "caption")),
    ...articles.map((a) => entry("article", "/article/" + encodeURIComponent(a.slug) + "/", a)),
  ];
});
