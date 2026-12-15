export const pageNames = {
  home: "الرئيسية", about: "من نحن", programs: "البرامج", projects: "المشاريع",
  knowledge: "المعرفة", project: "تفاصيل المشروع", news: "الأخبار", article: "تفاصيل الخبر",
  reports: "التقارير", team: "الفريق", join: "التطوع والشراكات",
  contact: "التواصل", faq: "الأسئلة الشائعة", privacy: "الخصوصية", "code-of-conduct": "مدونة السلوك", missing: "صفحة غير موجودة",
};

export const sections = {
  about: [["code-of-conduct","مدونة السلوك"],["reports","التقارير والشفافية"]],
  projects: [["programs","مجالات العمل والتدخلات"],["list","المشاريع"]],
  knowledge: [["guides","الأدلة"],["studies","الدراسات"],["reports","التقارير"],["tools","الأدوات"]],
  news: [["updates","الأخبار"],["activities","الأنشطة"],["partnerships","الشراكات"]],
};

export function sectionUrl(page, key) {
  if (key === "code-of-conduct") return "/code-of-conduct/";
  if (page === "about" && key === "reports") return "/reports/";
  return key === "programs" ? "/programs/" : "/" + page + "/#" + key;
}
