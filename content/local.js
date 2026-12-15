const organizationStatement = "مؤسسة مُدرجات للتنمية، نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.";
const page = (slug, title, titleEn) => ({ slug, title, titleEn, summary: "", summaryEn: "", sections: [] });

export const pages = [
  {...page("home", "الرئيسية", "Home"), sections: [{key: "intro", title: organizationStatement, titleEn: "At Mudrajat Development Foundation, we come together around community needs and open doors to learning, work, and participation in building a better future."}]},
  page("about", "من نحن", "About"),
  page("programs", "البرامج", "Programs"),
  page("projects", "المشاريع", "Projects"),
  page("knowledge", "المعرفة", "Knowledge"),
  page("news", "الأخبار", "News"),
  page("reports", "التقارير", "Reports"),
  page("team", "الفريق", "Team"),
  page("join", "التطوع والشراكات", "Volunteering and Partnerships"),
  page("contact", "التواصل", "Contact"),
  page("faq", "الأسئلة الشائعة", "Frequently Asked Questions"),
  page("privacy", "الخصوصية", "Privacy"),
  page("code-of-conduct", "مدونة السلوك", "Code of Conduct"),
];

export const settings = {
  organization: "مؤسسة مُدرجات للتنمية",
  organizationStatement,
  organizationStatementEn: "At Mudrajat Development Foundation, we come together around community needs and open doors to learning, work, and participation in building a better future.",
  logo: "/assets/logo.png",
  socialLinks: {
    instagram: "REPLACE_WITH_OFFICIAL_INSTAGRAM_URL",
    facebook: "REPLACE_WITH_OFFICIAL_FACEBOOK_URL",
    youtube: "REPLACE_WITH_OFFICIAL_YOUTUBE_URL",
  },
  videoSource: "REPLACE_WITH_APPROVED_VIDEO_SOURCE",
  gallery: [],
  values: [],
  slides: [
    {image: "/assets/community-terraces.jpg"},
    {image: "/assets/learning-workshop.jpg"},
    {image: "/assets/livelihood-workshop.jpg"},
  ],
};

export const programs = [];
export const projects = [];
export const articles = [];
export const resources = [];
