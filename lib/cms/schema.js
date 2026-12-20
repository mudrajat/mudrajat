// Content model shared by the admin dashboard (client) and the server.
// Fields marked `i18n: true` are stored twice: `name` (Arabic) and `nameEn` (English).

export const PAGE_TEMPLATES = [
  ["default", "صفحة مرنة (تُبنى من الكتل)"],
  ["home", "الصفحة الرئيسية"],
  ["about", "من نحن"],
  ["programs", "البرامج"],
  ["projects", "المشاريع"],
  ["knowledge", "المعرفة (حسب التصنيفات)"],
  ["news", "الأخبار (حسب التصنيفات)"],
  ["reports", "التقارير"],
  ["videos", "الفيديو"],
  ["gallery", "معرض الصور"],
  ["team", "الفريق"],
  ["join", "التطوع والشراكات (مع نموذج)"],
  ["contact", "تواصل معنا (مع نموذج)"],
  ["faq", "الأسئلة الشائعة"],
];

export const TEMPLATE_HINTS = {
  default:
    "كل قسم يُعرض حسب نوعه (نص، صورة ونص، بطاقات، أسئلة، زر، فيديو يوتيوب، مجموعة محتوى، نموذج). رتّب الأقسام بالأسهم.",
  home:
    "ترتيب الأقسام هنا هو ترتيب ظهورها في الرئيسية. يمكن إخفاء أي قسم أو إضافة أقسام مرنة جديدة. الشرائح المتحركة تُدار من «إعدادات الموقع».",
  about:
    "المفاتيح المستخدمة: intro، vision، mission، values، code-of-conduct، method، governance. القيم تُدار من «إعدادات الموقع»، وأي قسم إضافي يظهر في نهاية الصفحة.",
  programs: "تُعرض البرامج من قسم «البرامج»، والأقسام هنا تظهر كخطوات «كيف نعمل؟».",
  projects: "تُعرض المشاريع من قسم «المشاريع» مع فلترة حسب التصنيف.",
  knowledge: "تُعرض الموارد مجمّعة حسب تصنيفات «المعرفة» (عدا تصنيف reports).",
  news: "تُعرض الأخبار مجمّعة حسب تصنيفات «الأخبار».",
  reports: "تُعرض التقارير الميدانية ثم الوثائق المؤسسية (موارد بتصنيف reports).",
  videos: "تُعرض الفيديوهات (روابط يوتيوب) من قسم «الفيديو».",
  gallery: "تُعرض الصور من قسم «معرض الصور» مع فلترة حسب التصنيف.",
  team: "كل قسم بطاقة لفريق (العنوان = اسم الفريق، النص = الوصف). القسم بالمفتاح partners يظهر أسفلها.",
  join: "الأقسام تظهر بجوار نموذج التطوع. الرسائل تصل إلى «صندوق الرسائل».",
  contact: "الأقسام تظهر بجوار نموذج التواصل. بيانات التواصل تُدار من «إعدادات الموقع».",
  faq: "كل قسم سؤال (العنوان) وجواب (النص).",
};

export const BLOCK_TYPES = [
  ["text", "نص وعنوان"],
  ["media", "صورة ونص جنبًا إلى جنب"],
  ["cards", "بطاقات"],
  ["faq", "أسئلة قابلة للطي"],
  ["button", "دعوة لإجراء (زر)"],
  ["youtube", "فيديو يوتيوب"],
  ["image", "صورة كاملة العرض"],
  ["collection", "عرض مجموعة محتوى"],
  ["form", "نموذج تواصل / تطوع"],
  // Built-in home sections
  ["intro", "الرئيسية: المقدمة"],
  ["programs", "الرئيسية: البرامج"],
  ["knowledge", "الرئيسية: المعرفة والمشاريع"],
  ["featured", "الرئيسية: نص المشروع المميز (بيانات فقط)"],
  ["reports", "الرئيسية: التقارير"],
  ["videos", "الرئيسية: الفيديو"],
  ["gallery", "الرئيسية: معرض الصور"],
  ["join", "الرئيسية: بطاقات المشاركة"],
  ["values", "الرئيسية: القيم"],
];

export const COLLECTION_OPTIONS = [
  ["programs", "البرامج"],
  ["projects", "المشاريع"],
  ["articles", "الأخبار"],
  ["resources", "المعرفة والوثائق"],
  ["fieldReports", "التقارير الميدانية"],
  ["videos", "الفيديو"],
  ["gallery", "معرض الصور"],
];

const show = (...types) => ({ field: "type", in: types });

const sectionItemFields = [
  { name: "title", label: "العنوان", type: "text", i18n: true },
  { name: "body", label: "النص", type: "textarea", i18n: true },
  { name: "image", label: "صورة", type: "image" },
  { name: "href", label: "رابط (اختياري)", type: "url" },
];

export const sectionFields = [
  { name: "type", label: "نوع القسم", type: "select", options: BLOCK_TYPES, default: "text" },
  {
    name: "key",
    label: "المعرّف (للروابط مثل #vision)",
    type: "text",
    help: "أحرف إنجليزية صغيرة وشرطات فقط. يُستخدم في الروابط الداخلية للقسم.",
  },
  { name: "hidden", label: "إخفاء هذا القسم", type: "checkbox" },
  { name: "title", label: "العنوان", type: "textarea", rows: 2, i18n: true },
  { name: "body", label: "النص", type: "textarea", i18n: true, showIf: { field: "type", notIn: ["youtube", "collection", "join", "values"] } },
  { name: "image", label: "الصورة", type: "image", showIf: show("media", "image") },
  { name: "imageAlt", label: "وصف الصورة", type: "text", i18n: true, showIf: show("media", "image") },
  { name: "buttonLabel", label: "نص الزر", type: "text", i18n: true, showIf: show("button", "media", "text") },
  { name: "buttonHref", label: "رابط الزر", type: "url", showIf: show("button", "media", "text") },
  { name: "videoUrl", label: "رابط فيديو يوتيوب", type: "youtube", showIf: show("youtube") },
  { name: "collection", label: "المجموعة", type: "select", options: COLLECTION_OPTIONS, showIf: show("collection") },
  { name: "limit", label: "عدد العناصر (0 = الكل)", type: "number", showIf: show("collection") },
  {
    name: "formType",
    label: "نوع النموذج",
    type: "select",
    options: [
      ["contact", "تواصل"],
      ["join", "تطوع وشراكات"],
    ],
    showIf: show("form"),
  },
  {
    name: "items",
    label: "العناصر",
    type: "list",
    itemLabel: "title",
    fields: sectionItemFields,
    showIf: show("cards", "faq"),
  },
];

const detailSections = {
  name: "sections",
  label: "أقسام صفحة التفاصيل",
  type: "list",
  itemLabel: "title",
  fields: [
    { name: "key", label: "المعرّف", type: "text" },
    { name: "title", label: "العنوان", type: "text", i18n: true },
    { name: "body", label: "النص", type: "textarea", i18n: true },
  ],
};

export const COLLECTIONS = {
  pages: {
    label: "الصفحات",
    singular: "صفحة",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "عنوان الصفحة", type: "text", i18n: true, required: true },
      { name: "summary", label: "الوصف المختصر", type: "textarea", rows: 2, i18n: true },
      { name: "template", label: "قالب الصفحة", type: "select", options: PAGE_TEMPLATES, default: "default" },
      { name: "image", label: "صورة الغلاف", type: "image" },
      { name: "imageAlt", label: "وصف صورة الغلاف", type: "text", i18n: true },
      { name: "sections", label: "أقسام الصفحة", type: "list", itemLabel: "title", fields: sectionFields },
    ],
  },
  programs: {
    label: "البرامج",
    singular: "برنامج",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "اسم البرنامج", type: "text", i18n: true, required: true },
      { name: "summary", label: "الوصف", type: "textarea", i18n: true },
      { name: "image", label: "الصورة", type: "image" },
      { name: "imageAlt", label: "وصف الصورة", type: "text", i18n: true },
    ],
  },
  projects: {
    label: "المشاريع",
    singular: "مشروع",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "اسم المشروع", type: "text", i18n: true, required: true },
      { name: "category", label: "التصنيف (يُستخدم في الفلترة)", type: "text", i18n: true },
      { name: "summary", label: "الملخص", type: "textarea", i18n: true },
      { name: "image", label: "الصورة", type: "image" },
      { name: "imageAlt", label: "وصف الصورة", type: "text", i18n: true },
      detailSections,
    ],
  },
  articles: {
    label: "الأخبار",
    singular: "خبر",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "عنوان الخبر", type: "text", i18n: true, required: true },
      { name: "category", label: "التصنيف", type: "select", optionsFrom: "articles" },
      { name: "date", label: "التاريخ", type: "date" },
      { name: "summary", label: "الملخص", type: "textarea", i18n: true },
      { name: "image", label: "الصورة", type: "image" },
      { name: "imageAlt", label: "وصف الصورة", type: "text", i18n: true },
      detailSections,
    ],
  },
  resources: {
    label: "المعرفة والوثائق",
    singular: "مورد",
    slug: "optional",
    titleField: "title",
    fields: [
      { name: "title", label: "العنوان", type: "text", i18n: true, required: true },
      {
        name: "category",
        label: "التصنيف",
        type: "select",
        optionsFrom: "resources",
        help: "تصنيف reports يظهر في صفحة التقارير وقسم الشفافية في «من نحن».",
      },
      { name: "description", label: "الوصف", type: "textarea", i18n: true },
      { name: "file", label: "الملف (PDF أو غيره) أو رابط", type: "file" },
    ],
  },
  fieldReports: {
    label: "التقارير الميدانية",
    singular: "تقرير",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "العنوان", type: "text", i18n: true, required: true },
      { name: "period", label: "النوع / الفترة", type: "text", i18n: true },
      { name: "summary", label: "الملخص", type: "textarea", i18n: true },
      { name: "image", label: "الصورة", type: "image" },
      { name: "file", label: "ملف التقرير (اختياري)", type: "file" },
    ],
  },
  videos: {
    label: "الفيديو",
    singular: "فيديو",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "عنوان الفيديو", type: "text", i18n: true, required: true },
      {
        name: "youtubeUrl",
        label: "رابط يوتيوب",
        type: "youtube",
        help: "الصق رابط الفيديو من يوتيوب (watch أو youtu.be أو shorts). لا يتم رفع ملفات فيديو للموقع.",
      },
      { name: "category", label: "التصنيف", type: "text", i18n: true },
      { name: "duration", label: "المدة (مثل 03:20)", type: "text" },
      { name: "summary", label: "الوصف", type: "textarea", i18n: true },
      { name: "poster", label: "صورة مصغّرة مخصّصة (اختياري — تُؤخذ من يوتيوب تلقائيًا)", type: "image" },
    ],
  },
  gallery: {
    label: "معرض الصور",
    singular: "صورة",
    slug: "required",
    titleField: "title",
    fields: [
      { name: "title", label: "العنوان", type: "text", i18n: true, required: true },
      { name: "image", label: "الصورة", type: "image", required: true },
      { name: "caption", label: "الوصف", type: "textarea", i18n: true },
      { name: "category", label: "التصنيف", type: "select", optionsFrom: "gallery" },
    ],
  },
  categories: {
    label: "التصنيفات",
    singular: "تصنيف",
    slug: "required",
    titleField: "title",
    slugHelp: "مفتاح التصنيف بالإنجليزية (يُستخدم كرابط #key في الصفحة).",
    fields: [
      {
        name: "group",
        label: "تصنيف لـ",
        type: "select",
        options: [
          ["resources", "المعرفة والوثائق"],
          ["articles", "الأخبار"],
          ["gallery", "معرض الصور"],
        ],
        default: "resources",
      },
      { name: "title", label: "اسم التصنيف", type: "text", i18n: true, required: true },
    ],
  },
};

export const CONTENT_COLLECTIONS = [
  "programs",
  "projects",
  "articles",
  "resources",
  "fieldReports",
  "videos",
  "gallery",
  "categories",
];

const linkFields = [
  { name: "label", label: "النص", type: "text", i18n: true, required: true },
  { name: "href", label: "الرابط", type: "url", help: "مثال: /about/ أو /about/#vision أو https://..." },
  { name: "newTab", label: "فتح في نافذة جديدة", type: "checkbox" },
  { name: "hidden", label: "إخفاء", type: "checkbox" },
];

export const MENU_FIELDS = {
  header: {
    name: "header",
    label: "القائمة الرئيسية (أعلى الموقع)",
    type: "list",
    itemLabel: "label",
    fields: [
      ...linkFields,
      { name: "children", label: "القائمة المنسدلة", type: "list", itemLabel: "label", fields: linkFields },
    ],
  },
  footer: { name: "footer", label: "روابط التذييل", type: "list", itemLabel: "label", fields: linkFields },
  joinCards: {
    name: "joinCards",
    label: "بطاقات «معًا نفتح آفاقًا» في الرئيسية",
    type: "list",
    itemLabel: "label",
    fields: linkFields,
  },
};

export const SOCIAL_KEYS = [
  ["x", "X (تويتر)"],
  ["facebook", "فيسبوك"],
  ["instagram", "إنستغرام"],
  ["linkedin", "لينكدإن"],
  ["youtube", "يوتيوب"],
];

export const SETTINGS_GROUPS = [
  {
    title: "الهوية",
    fields: [
      { name: "brand", label: "الاسم المختصر (يظهر في الشعار)", type: "text", i18n: true },
      { name: "organization", label: "اسم المؤسسة الكامل", type: "text", i18n: true },
      {
        name: "logoImage",
        label: "شعار مخصّص (اختياري — يستبدل الشعار المرسوم)",
        type: "image",
      },
    ],
  },
  {
    title: "محركات البحث",
    fields: [
      { name: "seoTitle", label: "عنوان الموقع في المتصفح ومحركات البحث", type: "text" },
      { name: "seoDescription", label: "وصف الموقع لمحركات البحث", type: "textarea", rows: 3 },
    ],
  },
  {
    title: "الواجهة الرئيسية (الشرائح المتحركة)",
    fields: [
      { name: "heroStatement", label: "العبارة أسفل العنوان", type: "textarea", rows: 3, i18n: true },
      {
        name: "slides",
        label: "الشرائح",
        type: "list",
        itemLabel: "label",
        fields: [
          { name: "image", label: "الصورة", type: "image" },
          { name: "alt", label: "وصف الصورة", type: "text", i18n: true },
          { name: "title", label: "العنوان الرئيسي", type: "textarea", rows: 2, i18n: true },
          { name: "accent", label: "السطر المميّز", type: "text", i18n: true },
          { name: "label", label: "اسم الزر السفلي", type: "text", i18n: true },
          { name: "small", label: "النص الصغير للزر", type: "text", i18n: true },
        ],
      },
    ],
  },
  {
    title: "قيم المؤسسة",
    fields: [
      {
        name: "values",
        label: "القيم",
        type: "list",
        itemLabel: "title",
        fields: [
          { name: "key", label: "المعرّف", type: "text" },
          { name: "title", label: "القيمة", type: "text", i18n: true },
          { name: "body", label: "الوصف", type: "textarea", rows: 2, i18n: true },
        ],
      },
    ],
  },
  {
    title: "التواصل والتذييل",
    fields: [
      { name: "footer", label: "وصف المؤسسة في التذييل", type: "textarea", rows: 2, i18n: true },
      { name: "footerCtaHref", label: "رابط زر التذييل", type: "url" },
      { name: "contactEmail", label: "البريد الإلكتروني", type: "text" },
      { name: "contactPhone", label: "الهاتف", type: "text" },
      { name: "address", label: "العنوان", type: "textarea", rows: 2, i18n: true },
      { name: "workingHours", label: "ساعات العمل", type: "text", i18n: true },
      {
        name: "socials",
        label: "حسابات التواصل الاجتماعي",
        type: "list",
        itemLabel: "label",
        fields: [
          { name: "key", label: "المنصة", type: "select", options: SOCIAL_KEYS },
          { name: "label", label: "الاسم", type: "text", i18n: true },
          { name: "href", label: "الرابط", type: "url" },
        ],
      },
    ],
  },
];
