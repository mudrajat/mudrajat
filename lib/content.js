import "server-only";
import { cache } from "react";
import * as local from "../content/local";

const base = process.env.STRAPI_URL?.replace(/\/+$/, "");
const token = process.env.STRAPI_API_TOKEN;
const collections = {
  pages: "site-pages",
  programs: "programs",
  projects: "projects",
  articles: "articles",
  resources: "resources",
};

async function read(path, params) {
  const response = await fetch(base + "/api/" + path + "?" + new URLSearchParams(params), {
    headers: token ? { Authorization: "Bearer " + token } : {},
    next: { revalidate: 60 },
  });
  if (!response.ok) throw new Error("Strapi /" + path + " returned HTTP " + response.status);
  return response.json();
}

function media(asset) {
  if (!asset?.url) return null;
  const url = new URL(asset.url, base + "/");
  return ["http:", "https:"].includes(url.protocol) ? url.href : null;
}

export const getSettings = cache(async () => {
  if (!base) return local.settings;
  const { data } = await read("site-setting", {
    "populate[logo]": "true",
    "populate[slides][populate]": "image",
    "populate[values]": "true",
  });
  if (!data) throw new Error("Publish site-setting in Strapi first.");
  return {
    ...local.settings,
    ...data,
    logo: media(data.logo) || local.settings.logo,
    values: data.values || local.settings.values,
    slides: (data.slides || local.settings.slides).map((slide, idx) => ({
      ...(local.settings.slides[idx] || {}),
      ...slide,
      image: media(slide.image) || local.settings.slides[idx]?.image || null,
    })),
  };
});

export const getCollection = cache(async (name) => {
  if (!base || !Object.hasOwn(collections, name)) return local[name] || [];
  const records = [];
  let page = 1;
  let totalPages;
  do {
    const { data, meta } = await read(collections[name], {
      populate: "*",
      "sort[0]": "position:asc",
      "sort[1]": "documentId:asc",
      "pagination[page]": String(page),
      "pagination[pageSize]": "100",
    });
    if (!Array.isArray(data) || !meta?.pagination) {
      throw new Error("Invalid Strapi collection: " + name);
    }
    records.push(
      ...data.map((record) => ({
        ...record,
        image: media(record.image),
        file: media(record.file),
        sections: record.sections || [],
      }))
    );
    totalPages = meta.pagination.pageCount;
    page++;
  } while (page <= totalPages);
  return records;
});

export const getPage = cache(async (slug) =>
  (await getCollection("pages")).find((page) => page.slug === slug)
);

export const getSearchIndex = cache(async () => {
  const [pages, programs, projects, resources, articles, videos, gallery, fieldReports] =
    await Promise.all([
      getCollection("pages"),
      getCollection("programs"),
      getCollection("projects"),
      getCollection("resources"),
      getCollection("articles"),
      getCollection("videos"),
      getCollection("gallery"),
      getCollection("fieldReports"),
    ]);

  return [
    ...pages
      .filter((p) => p.slug !== "home")
      .map((p) => ({
        kind: "page",
        href: "/" + p.slug + "/",
        title: p.title,
        titleEn: p.titleEn || p.title,
        summary: p.summary || "",
        summaryEn: p.summaryEn || p.summary || "",
        extra: (p.sections || [])
          .map((s) => [s.title, s.body, s.titleEn, s.bodyEn].filter(Boolean).join(" "))
          .join(" "),
      })),
    ...programs.map((p) => ({
      kind: "program",
      href: "/programs/#" + p.slug,
      title: p.title,
      titleEn: p.titleEn || p.title,
      summary: p.summary || "",
      summaryEn: p.summaryEn || p.summary || "",
    })),
    ...projects.map((p) => ({
      kind: "project",
      href: "/project/" + encodeURIComponent(p.slug) + "/",
      title: p.title,
      titleEn: p.titleEn || p.title,
      summary: p.summary || "",
      summaryEn: p.summaryEn || p.summary || "",
    })),
    ...resources.map((r) => ({
      kind: "resource",
      href: r.category === "reports" ? "/about/#governance" : "/knowledge/#" + r.category,
      title: r.title,
      titleEn: r.titleEn || r.title,
      summary: r.description || "",
      summaryEn: r.descriptionEn || r.description || "",
    })),
    ...fieldReports.map((r) => ({
      kind: "report",
      href: "/reports/",
      title: r.title,
      titleEn: r.titleEn || r.title,
      summary: r.summary || "",
      summaryEn: r.summaryEn || r.summary || "",
    })),
    ...videos.map((v) => ({
      kind: "video",
      href: "/videos/",
      title: v.title,
      titleEn: v.titleEn || v.title,
      summary: v.summary || "",
      summaryEn: v.summaryEn || v.summary || "",
    })),
    ...gallery.map((g) => ({
      kind: "gallery",
      href: "/gallery/",
      title: g.title,
      titleEn: g.titleEn || g.title,
      summary: g.caption || "",
      summaryEn: g.captionEn || g.caption || "",
    })),
    ...articles.map((a) => ({
      kind: "article",
      href: "/article/" + encodeURIComponent(a.slug) + "/",
      title: a.title,
      titleEn: a.titleEn || a.title,
      summary: a.summary || "",
      summaryEn: a.summaryEn || a.summary || "",
    })),
  ];
});
