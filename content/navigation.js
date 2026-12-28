export const pageNames = {
  ar: {
    home: "الرئيسية",
    about: "من نحن",
    "code-of-conduct": "مدونة السلوك",
    programs: "مجالات عملنا",
    projects: "مشاريعنا",
    knowledge: "معرفة",
    project: "تفاصيل المشروع",
    news: "الأخبار",
    article: "تفاصيل الخبر",
    reports: "تقارير",
    videos: "الفيديو",
    gallery: "الجاليري",
    team: "فريقنا",
    join: "التطوع والشراكات",
    contact: "تواصل معنا",
    faq: "الأسئلة الشائعة",
    privacy: "سياسة الخصوصية",
    search: "البحث",
    missing: "صفحة غير موجودة",
  },
  en: {
    home: "Home",
    about: "Who We Are",
    "code-of-conduct": "Code of Conduct",
    programs: "Our Areas of Work",
    projects: "Projects",
    knowledge: "Knowledge",
    project: "Project Details",
    news: "News",
    article: "Article Details",
    reports: "Reports",
    videos: "Videos",
    gallery: "Gallery",
    team: "Our Team",
    join: "Volunteering & Partnerships",
    contact: "Contact Us",
    faq: "FAQ",
    privacy: "Privacy Policy",
    search: "Search",
    missing: "Page Not Found",
  },
};

export const primaryNav = ["about", "programs", "knowledge", "reports", "videos", "gallery"];

export const sections = {
  about: [
    ["intro", { ar: "التعريف بالمؤسسة", en: "About the Foundation" }],
    ["vision", { ar: "رؤيتنا", en: "Our Vision" }],
    ["mission", { ar: "رسالتنا", en: "Our Mission" }],
    ["philosophy", { ar: "فلسفتنا التنموية", en: "Our Development Philosophy" }],
    ["priorities", { ar: "أولوياتنا التنموية", en: "Our Development Priorities" }],
    ["method", { ar: "نهجنا التنموي", en: "Our Development Approach" }],
    ["code-of-conduct", { ar: "مدونة السلوك", en: "Code of Conduct" }],
    ["governance", { ar: "الحوكمة والشفافية", en: "Governance & Transparency" }],
    ["team", { ar: "فريقنا", en: "Our Team" }],
  ],
  programs: [
    ["capacity-building", { ar: "بناء القدرات والتطوير المؤسسي", en: "Capacity Building & Institutional Development" }],
    ["community-protection", { ar: "التنمية والحماية المجتمعية", en: "Community Development & Protection" }],
    ["research-policy", { ar: "البحوث والمعرفة والسياسات العامة", en: "Research, Knowledge & Public Policy" }],
    ["partnerships-localization", { ar: "الشراكات والتوطين", en: "Partnerships & Localization" }],
  ],
  knowledge: [
    ["guides", { ar: "الأدلة", en: "Guides" }],
    ["studies", { ar: "الدراسات", en: "Studies" }],
    ["tools", { ar: "الأدوات", en: "Tools" }],
    ["projects", { ar: "مشاريعنا", en: "Our Projects" }],
  ],
  projects: [
    ["programs", { ar: "مجالات عملنا", en: "Our Areas of Work" }],
    ["list", { ar: "المشاريع", en: "Projects" }],
  ],
  reports: [],
  videos: [],
  gallery: [],
  news: [
    ["updates", { ar: "أخبار المؤسسة", en: "Foundation Updates" }],
    ["activities", { ar: "الأنشطة", en: "Activities" }],
    ["partnerships", { ar: "الشراكات", en: "Partnerships" }],
  ],
};

export function getPageName(key, locale = "ar") {
  return pageNames[locale]?.[key] || pageNames.ar[key] || key;
}

export function getSections(page, locale = "ar") {
  return (sections[page] || []).map(([key, label]) => [
    key,
    typeof label === "string" ? label : label[locale] || label.ar,
  ]);
}

export function sectionUrl(page, key) {
  if (key === "programs") return "/programs/";
  if (key === "projects") return "/projects/";
  if (key === "code-of-conduct") return "/code-of-conduct/";
  if (key === "team") return "/team/";
  return "/" + page + "/#" + key;
}
