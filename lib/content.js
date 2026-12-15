import "server-only";
import { cache } from "react";
import * as local from "../content/local";

const base = process.env.STRAPI_URL?.replace(/\/+$/, "");
const token = process.env.STRAPI_API_TOKEN;
const collections = {
  pages: "site-pages", programs: "programs", projects: "projects",
  articles: "articles", resources: "resources",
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
    "populate[logo]": "true", "populate[slides][populate]": "image", "populate[values]": "true", "populate[gallery][populate]": "image",
  });
  if (!data) throw new Error("Publish site-setting in Strapi first.");
  const socialLinks = Object.fromEntries(["instagram", "facebook", "youtube"].map(name=>[name,data[name+"Url"] || local.settings.socialLinks[name]]));
  return { ...data, logo: media(data.logo) || local.settings.logo, values: data.values || [], socialLinks,
    organizationStatement: data.organizationStatement || local.settings.organizationStatement,
    organizationStatementEn: data.organizationStatementEn || local.settings.organizationStatementEn,
    videoSource: data.videoSource || local.settings.videoSource,
    gallery: (data.gallery || []).map(item=>({ ...item, image: media(item.image) })).filter(item=>item.image),
    slides: (data.slides || []).map(slide => ({ ...slide, image: media(slide.image) })) };
});

export const getCollection = cache(async (name) => {
  if (!base) return local[name];
  const records = [];
  let page = 1;
  let totalPages;
  do {
    const { data, meta } = await read(collections[name], {
      populate: "*", "sort[0]": "position:asc", "sort[1]": "documentId:asc",
      "pagination[page]": String(page), "pagination[pageSize]": "100",
    });
    if (!Array.isArray(data) || !meta?.pagination) throw new Error("Invalid Strapi collection: " + name);
    records.push(...data.map(record => ({ ...record, image: media(record.image),
      file: media(record.file), sections: record.sections || [] })));
    totalPages = meta.pagination.pageCount;
    page++;
  } while (page <= totalPages);
  return records;
});
export const getPage = cache(async slug => (await getCollection("pages")).find(page => page.slug === slug));
