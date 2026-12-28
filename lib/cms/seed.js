import * as local from "../../content/local";
import { pageNames, sections as navSections } from "../../content/navigation";
import { ui } from "../../content/i18n";

const TEMPLATE_SLUGS = new Set([
  "home",
  "about",
  "programs",
  "projects",
  "knowledge",
  "news",
  "reports",
  "videos",
  "gallery",
  "join",
  "contact",
  "faq",
]);

const HOME_TYPES = new Set([
  "intro",
  "programs",
  "values",
  "knowledge",
  "featured",
  "reports",
  "videos",
  "gallery",
  "join",
]);

const link = (label, labelEn, href, children) => ({
  label,
  labelEn,
  href,
  newTab: false,
  hidden: false,
  ...(children ? { children } : {}),
});

function sectionHref(page, key) {
  if (key === "programs") return "/programs/";
  if (key === "projects") return "/projects/";
  if (key === "code-of-conduct") return "/code-of-conduct/";
  if (key === "team") return "/team/";
  return "/" + page + "/#" + key;
}

function buildMenus() {
  const header = ["about", "programs", "knowledge", "reports", "videos", "gallery"].map((key) =>
    link(
      pageNames.ar[key],
      pageNames.en[key],
      "/" + key + "/",
      (navSections[key] || []).map(([id, label]) => link(label.ar, label.en, sectionHref(key, id)))
    )
  );
  const footer = [
    "about",
    "code-of-conduct",
    "programs",
    "knowledge",
    "reports",
    "videos",
    "gallery",
    "team",
    "join",
    "contact",
    "faq",
    "privacy",
  ].map((key) => link(pageNames.ar[key], pageNames.en[key], "/" + key + "/"));
  const joinCards = ui.ar.joinCards.map(([label, href], i) => link(label, ui.en.joinCards[i]?.[0] || label, href));
  return { header, footer, joinCards };
}

function buildCategories() {
  const knowledge = [
    ["reports", "التقارير والوثائق المؤسسية", "Institutional Reports & Documents"],
    ...navSections.knowledge.filter(([key]) => key !== "projects").map(([key, l]) => [key, l.ar, l.en]),
  ];
  const news = navSections.news.map(([key, l]) => [key, l.ar, l.en]);
  const galleryMap = new Map();
  for (const item of local.gallery) {
    if (!galleryMap.has(item.category)) {
      galleryMap.set(item.category, [item.category, item.categoryLabel, item.categoryLabelEn]);
    }
  }
  const make = (group, rows) =>
    rows.map(([slug, title, titleEn]) => ({ collection: "categories", slug, data: { group, title, titleEn } }));
  return [...make("resources", knowledge), ...make("articles", news), ...make("gallery", [...galleryMap.values()])];
}

export function buildSeed() {
  const pages = local.pages.map((page) => {
    const template = TEMPLATE_SLUGS.has(page.slug) ? page.slug : "default";
    return {
      collection: "pages",
      slug: page.slug,
      data: {
        ...page,
        template,
        sections: page.sections.map((section) => ({
          ...section,
          type: section.type || (template === "home" && HOME_TYPES.has(section.key) ? section.key : "text"),
          hidden: template === "home" && section.key === "values",
        })),
      },
    };
  });

  const simple = (collection, items, slugOf = (item) => item.slug) =>
    items.map((item) => ({ collection, slug: slugOf(item) || null, data: { ...item } }));

  const entries = [
    ...pages,
    ...simple("programs", local.programs),
    ...simple("projects", local.projects),
    ...simple("articles", local.articles),
    ...simple("resources", local.resources, () => null),
    ...simple("fieldReports", local.fieldReports),
    ...local.videos.map(({ id, videoUrl, ...video }) => ({
      collection: "videos",
      slug: id,
      data: { ...video, youtubeUrl: videoUrl || "" },
    })),
    ...local.gallery.map(({ id, categoryLabel, categoryLabelEn, ...item }) => ({
      collection: "gallery",
      slug: id,
      data: item,
    })),
    ...buildCategories(),
  ];

  // Positions are per collection.
  const counters = {};
  for (const entry of entries) {
    counters[entry.collection] = (counters[entry.collection] ?? -1) + 1;
    entry.position = counters[entry.collection];
    delete entry.data.slug;
    delete entry.data.id;
  }

  const { logo, ...settings } = local.settings;

  return {
    kv: {
      settings: {
        ...settings,
        logoImage: "",
        seoTitle: "مؤسسة مُدرجات للتنمية | Mudarajat Development Foundation",
        seoDescription:
          "مؤسسة مُدرجات للتنمية — مؤسسة تنموية يمنية غير ربحية ومستقلة تسعى للإسهام في التغيير الإيجابي عبر تنمية مستدامة تقودها مجتمعات مُمكّنة ومؤسسات فاعلة.",
        footerCtaHref: "/contact/",
        contactEmail: "",
        contactPhone: "",
        address: "",
        addressEn: "",
        workingHours: "",
        workingHoursEn: "",
      },
      menus: buildMenus(),
      ui: { ar: {}, en: {} },
    },
    entries,
  };
}
