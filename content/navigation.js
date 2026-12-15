export const pageNames = {
  home: "الرئيسية", about: "من نحن", programs: "البرامج", projects: "مشاريعنا",
  knowledge: "مركز المعرفة", project: "تفاصيل المشروع", news: "أخبار", article: "تفاصيل الخبر",
  reports: "التقارير والشفافية", team: "الفريق والشركاء", join: "التطوع والشراكات",
  contact: "تواصل معنا", faq: "الأسئلة الشائعة", privacy: "سياسة الخصوصية", missing: "صفحة غير موجودة",
};

export const sections = {
  about: [["intro","التعريف بالمؤسسة"],["vision","رؤيتنا"],["mission","رسالتنا"],["values","قيمنا"],["method","منهجيتنا"]],
  projects: [["programs","مجالات العمل والتدخلات"],["list","المشاريع"]],
  knowledge: [["guides","الأدلة"],["studies","الدراسات"],["reports","التقارير"],["tools","الأدوات"]],
  news: [["updates","أخبار المؤسسة"],["activities","الأنشطة"],["partnerships","الشراكات"]],
};

export function sectionUrl(page, key) {
  return key === "programs" ? "/programs/" : "/" + page + "/#" + key;
}
