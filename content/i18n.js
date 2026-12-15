const messages = {
  ar: {
    "nav.home": "الرئيسية", "nav.about": "من نحن", "nav.programs": "البرامج", "nav.projects": "المشاريع", "nav.knowledge": "المعرفة", "nav.news": "الأخبار", "nav.reports": "التقارير", "nav.team": "الفريق", "nav.join": "التطوع والشراكات", "nav.contact": "التواصل", "nav.faq": "الأسئلة الشائعة", "nav.privacy": "الخصوصية", "nav.code-of-conduct": "مدونة السلوك",
    "section.about.code-of-conduct": "مدونة السلوك", "section.about.reports": "التقارير والشفافية", "section.projects.programs": "البرامج", "section.projects.list": "المشاريع", "section.knowledge.guides": "الأدلة", "section.knowledge.studies": "الدراسات", "section.knowledge.reports": "التقارير", "section.knowledge.tools": "الأدوات", "section.news.updates": "الأخبار", "section.news.activities": "الأنشطة", "section.news.partnerships": "الشراكات",
    "home.programs": "برامجنا", "home.codeOfConduct": "مدونة السلوك", "home.knowledge": "المعرفة", "home.reports": "التقارير", "home.video": "الفيديو", "home.videoEmpty": "لا يتوفر فيديو معتمد حاليًا.", "home.gallery": "معرض الصور", "home.galleryEmpty": "لا تتوفر صور معتمدة للمعرض حاليًا.", "home.contentEmpty": "لا يتوفر محتوى معتمد حاليًا.", "home.volunteer": "التطوع", "home.partnerships": "الشراكات", "home.team": "الفريق", "home.contact": "التواصل",
    "search.open": "فتح البحث", "search.close": "إغلاق البحث", "search.label": "ابحث في الموقع", "search.placeholder": "اكتب كلمة للبحث", "search.submit": "بحث", "search.title": "نتائج البحث", "search.empty": "لم يُعثر على نتائج.", "search.prompt": "أدخل كلمة للبحث في محتوى الموقع.", "search.resultType.page": "صفحة", "search.resultType.program": "برنامج", "search.resultType.project": "مشروع", "search.resultType.article": "مقال", "search.resultType.resource": "مورد معرفي",
    "language.switch": "English", "menu.open": "فتح القائمة", "menu.close": "إغلاق القائمة", "menu.label": "القائمة الرئيسية", "subnav.label": "أقسام", "logo.alt": "شعار مؤسسة مُدرجات للتنمية", "social.missing": "لم يُضف الرابط الرسمي بعد", "gallery.open": "فتح الصورة بالحجم الكامل", "page.home": "الرئيسية", "page.missing": "صفحة غير موجودة", "page.breadcrumb": "الرئيسية", "page.skip": "انتقل إلى المحتوى", "page.detailProject": "عن المشروع", "page.detailArticle": "المركز الإعلامي", "page.missingMessage": "هذه الصفحة غير موجودة.", "page.missingHelp": "يمكنك العودة إلى الصفحة الرئيسية ومتابعة التصفح.", "page.backHome": "العودة للرئيسية", "page.values": "القيم", "footer.copyright": "جميع الحقوق محفوظة",
  },
  en: {
    "nav.home": "Home", "nav.about": "About", "nav.programs": "Programs", "nav.projects": "Projects", "nav.knowledge": "Knowledge", "nav.news": "News", "nav.reports": "Reports", "nav.team": "Team", "nav.join": "Volunteering and Partnerships", "nav.contact": "Contact", "nav.faq": "Frequently Asked Questions", "nav.privacy": "Privacy", "nav.code-of-conduct": "Code of Conduct",
    "section.about.code-of-conduct": "Code of Conduct", "section.about.reports": "Reports and Transparency", "section.projects.programs": "Programs", "section.projects.list": "Projects", "section.knowledge.guides": "Guides", "section.knowledge.studies": "Studies", "section.knowledge.reports": "Reports", "section.knowledge.tools": "Tools", "section.news.updates": "News", "section.news.activities": "Activities", "section.news.partnerships": "Partnerships",
    "home.programs": "Our Programs", "home.codeOfConduct": "Code of Conduct", "home.knowledge": "Knowledge", "home.reports": "Reports", "home.video": "Video", "home.videoEmpty": "No approved video is available yet.", "home.gallery": "Photo Gallery", "home.galleryEmpty": "No approved gallery photos are available yet.", "home.contentEmpty": "No approved content is available yet.", "home.volunteer": "Volunteering", "home.partnerships": "Partnerships", "home.team": "Team", "home.contact": "Contact",
    "search.open": "Open search", "search.close": "Close search", "search.label": "Search the website", "search.placeholder": "Enter a search term", "search.submit": "Search", "search.title": "Search results", "search.empty": "No results found.", "search.prompt": "Enter a term to search the website content.", "search.resultType.page": "Page", "search.resultType.program": "Program", "search.resultType.project": "Project", "search.resultType.article": "Article", "search.resultType.resource": "Knowledge resource",
    "language.switch": "العربية", "menu.open": "Open menu", "menu.close": "Close menu", "menu.label": "Main navigation", "subnav.label": "Sections", "logo.alt": "Mudrajat Development Foundation logo", "social.missing": "Official URL not configured", "gallery.open": "Open full-size image", "page.home": "Home", "page.missing": "Page not found", "page.breadcrumb": "Home", "page.skip": "Skip to content", "page.detailProject": "About the project", "page.detailArticle": "Media center", "page.missingMessage": "This page is not available.", "page.missingHelp": "Return to the homepage to continue browsing.", "page.backHome": "Back to homepage", "page.values": "Values", "footer.copyright": "All rights reserved",
  },
};

export function getLocale(searchParams) {
  const value = Array.isArray(searchParams?.lang) ? searchParams.lang[0] : searchParams?.lang;
  return value === "en" ? "en" : "ar";
}

export function text(key, locale = "ar") {
  return messages[locale]?.[key] || messages.ar[key] || key;
}

export function localizedValue(item, field, locale = "ar") {
  if (locale === "en" && item?.[field + "En"]) return item[field + "En"];
  return item?.[field] || "";
}

export function localizedHref(href, locale = "ar") {
  if (!href || /^https?:\/\//i.test(href)) return href;
  const url = new URL(href, "https://mudrajat.invalid");
  url.searchParams.delete("lang");
  if (locale === "en") url.searchParams.set("lang", "en");
  return url.pathname + url.search + url.hash;
}