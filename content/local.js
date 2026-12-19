const photos = [
  "/assets/learning-workshop.jpg",
  "/assets/livelihood-workshop.jpg",
  "/assets/community-terraces.jpg",
  "/assets/community-dialogue.jpg",
  "/assets/youth-skills.jpg",
  "/assets/terraces-landscape.jpg",
];

const section = (key, title, body = "", titleEn = "", bodyEn = "") => ({
  key,
  title,
  body,
  titleEn,
  bodyEn,
});

const page = (
  slug,
  title,
  summary,
  sections = [],
  image = null,
  titleEn = "",
  summaryEn = ""
) => ({
  slug,
  title,
  summary,
  titleEn,
  summaryEn,
  sections,
  image,
});

export const pages = [
  page(
    "home",
    "الرئيسية",
    "من المجتمع، ومع المجتمع.",
    [
      section(
        "intro",
        "التنمية تبدأ بالإنسان.\nوتكبر بالعمل المشترك.",
        "نعمل بالشراكة مع المجتمعات المحلية لتطوير المهارات، ودعم المبادرات المستدامة، وبناء مساحات عملية للتعلّم والتأثير الإيجابي.",
        "Development begins with people.\nAnd grows through shared action.",
        "We work in partnership with local communities to strengthen skills, support sustainable initiatives, and build practical spaces for learning and lasting impact."
      ),
      section("programs", "برامجنا", "", "Our Programs", ""),
      section("values", "قيم تقود العمل", "", "Values Guiding Our Work", ""),
      section("knowledge", "معرفة", "", "Knowledge", ""),
      section(
        "featured",
        "نفتح أبواب التعلّم،\nونبني فرصًا للمستقبل.",
        "مساحة لعرض المعرفة التطبيقية والمبادرات التنموية ونتائجها الموثّقة مع المجتمع.",
        "Opening doors to learning,\nand building opportunities for the future.",
        "A space highlighting applied knowledge, community initiatives, and documented outcomes built alongside local participants."
      ),
      section(
        "reports",
        "تقارير",
        "موجزات ميدانية وإصدارات دورية توثّق أولويات المجتمع وتقدّم البرامج والمبادرات.",
        "Reports",
        "Field briefs and periodic publications documenting community priorities and the progress of local initiatives."
      ),
      section(
        "videos",
        "الفيديو",
        "مواد مرئية قصيرة توثّق ورش التعلّم، قصص العمل الميداني، واللقاءات المجتمعية.",
        "Videos",
        "Curated visual stories capturing learning workshops, field initiatives, and community conversations."
      ),
      section(
        "gallery",
        "معرض الصور",
        "لقطات مختارة من مساحات التعلّم والعمل المشترك والمبادرات المحلية.",
        "Photo Gallery",
        "Selected moments from learning spaces, collaborative workshops, and local community initiatives."
      ),
      section("join", "معًا، نفتح آفاقًا", "", "Together, We Open New Horizons", ""),
    ],
    null,
    "Home",
    "From the community, and with the community."
  ),

  page(
    "about",
    "من نحن؟",
    "مؤسسة مُدرجات للتنمية",
    [
      section(
        "intro",
        "التعريف بالمؤسسة",
        "مُدرجات مؤسسة مجتمع مدني محلية تنموية، نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.",
        "About the Foundation",
        "Mudrajat is a local civil society development foundation. We come together around community needs, opening doors to learning, livelihoods, and shared participation in building a better future."
      ),
      section(
        "vision",
        "رؤيتنا",
        "مجتمع قادر على المشاركة في تنميته، يمتلك فرص التعلّم والعمل.",
        "Our Vision",
        "An empowered community capable of participating in its own development, with equitable opportunities for learning and dignified work."
      ),
      section(
        "mission",
        "رسالتنا",
        "دعم القدرات والمبادرات المحلية من خلال التعاون والمشاركة.",
        "Our Mission",
        "Supporting local capacities and community-led initiatives through collaboration, shared learning, and active participation."
      ),
      section("values", "قيمنا", "", "Our Values", ""),
      section(
        "code-of-conduct",
        "مدونة السلوك",
        "يلتزم جميع أعضاء فريق مُدرجات والمتطوعين والشركاء بأعلى معايير النزاهة والاحترام وعدم التمييز وحماية كرامة المشاركين، وضمان بيئة آمنة وشفافة في جميع الأنشطة والمبادرات الميدانية.",
        "Code of Conduct",
        "All Mudrajat team members, volunteers, and partners uphold the highest standards of integrity, respect, non-discrimination, and safeguarding—ensuring a safe, dignified, and transparent environment across all programs and field activities."
      ),
      section(
        "method",
        "منهجيتنا",
        "تبدأ منهجيتنا بالاستماع إلى احتياجات المجتمع، ثم تصميم المبادرات مع المشاركين، ومتابعة التنفيذ والاستفادة من النتائج.",
        "Our Methodology",
        "Our methodology starts by listening closely to community needs, co-designing initiatives with local participants, and continuously learning from implementation and outcomes."
      ),
      section(
        "governance",
        "التقارير والشفافية",
        "نؤمن بأن الثقة تبدأ بالوضوح. تضم هذه المساحة الوثائق والتقارير المؤسسية والسياسات المعتمدة لضمان أعلى مستويات الحوكمة والمساءلة.",
        "Reports & Transparency",
        "We believe trust begins with clarity. This section brings together our institutional reports, accountability documents, and approved governance policies."
      ),
    ],
    null,
    "Who We Are",
    "Mudrajat Foundation for Development"
  ),

  page(
    "code-of-conduct",
    "مدونة السلوك",
    "المبادئ الأخلاقية والمهنية التي تحكم عمل مؤسسة مُدرجات للتنمية.",
    [
      section(
        "integrity",
        "النزاهة والشفافية",
        "الالتزام بالصدق والوضوح في جميع المعاملات الإدارية والمالية والميدانية، وتجنب أي تضارب في المصالح.",
        "Integrity & Transparency",
        "Upholding honesty and clarity across all administrative, financial, and field operations while avoiding conflicts of interest."
      ),
      section(
        "dignity",
        "احترام الكرامة وعدم التمييز",
        "معاملة جميع أفراد المجتمع والمشاركين بإنصاف واحترام كامل، دون أي تمييز، وصون خصوصيتهم وسلامتهم في كافة الأنشطة.",
        "Dignity & Non-Discrimination",
        "Treating every community member and participant with fairness and respect, safeguarding their privacy, voice, and well-being across all activities."
      ),
      section(
        "accountability",
        "المساءلة وحماية المشاركين",
        "توفير قنوات واضحة وآمنة للملاحظات والشكاوى، والالتزام بالمراجعة الدورية لضمان جودة الأثر وسلامة بيئة العمل.",
        "Accountability & Safeguarding",
        "Maintaining safe, accessible feedback channels and regular reviews to ensure ethical impact and a safe working environment."
      ),
    ],
    null,
    "Code of Conduct",
    "The ethical and professional principles guiding Mudrajat Foundation for Development."
  ),

  page(
    "programs",
    "برامجنا",
    "مجالات العمل والتدخلات التي نعمل من خلالها على بناء القدرات وتمكين المجتمع.",
    [
      section(
        "listen",
        "الاستماع لاحتياجات المجتمع",
        "",
        "Listening to community needs",
        ""
      ),
      section(
        "design",
        "تصميم المبادرات مع المشاركين",
        "",
        "Co-designing initiatives with participants",
        ""
      ),
      section(
        "follow",
        "التنفيذ والمتابعة والتعلّم",
        "",
        "Implementation, follow-up, and continuous learning",
        ""
      ),
    ],
    photos[0],
    "Our Programs",
    "Core areas of work and interventions focused on building capacities and strengthening community participation."
  ),

  page(
    "projects",
    "مشاريعنا",
    "تعرّف على مجالات عمل مُدرجات وتدخلاتها، وتصفّح المبادرات والمشاريع.",
    [],
    photos[1],
    "Our Projects",
    "Explore Mudrajat's areas of intervention and browse local initiatives and projects."
  ),

  page(
    "knowledge",
    "معرفة",
    "الأدلة والدراسات والأدوات المعرفية التي تتيحها المؤسسة لدعم التعلّم والمبادرات المحلية.",
    [],
    null,
    "Knowledge",
    "Guides, studies, and practical tools published by the foundation to support local learning and initiatives."
  ),

  page(
    "reports",
    "تقارير",
    "إصدارات وموجزات ميدانية وتقارير دورية توثّق الأثر وتطور البرامج.",
    [],
    null,
    "Reports",
    "Field briefs, institutional reports, and periodic documentation of program impact."
  ),

  page(
    "videos",
    "الفيديو",
    "نافذة المواد المرئية — لقاءات وورش وتوثيق حي لمبادرات مُدرجات في الميدان.",
    [],
    null,
    "Videos",
    "Visual library — field highlights, learning workshops, and stories from Mudrajat initiatives."
  ),

  page(
    "gallery",
    "معرض الصور",
    "نافذة الصور — توثيق بصري لمساحات التعلّم والعمل المجتمعي.",
    [],
    null,
    "Photo Gallery",
    "Visual gallery documenting learning workshops, community spaces, and collaborative initiatives."
  ),

  page(
    "news",
    "الأخبار",
    "تابع مستجدات المؤسسة وأنشطتها وشراكاتها.",
    [],
    photos[2],
    "News",
    "Follow the foundation's latest updates, activities, and partnerships."
  ),

  page(
    "team",
    "فريق المؤسسة",
    "فريق عمل وشركاء يلتقون حول هدف تنموي مشترك.",
    [
      section("management", "الإدارة", "القيادة والتوجيه المؤسسي", "Leadership", "Institutional direction & governance"),
      section("program", "البرامج", "تصميم وتنفيذ التدخلات التنموية", "Programs", "Program design & field implementation"),
      section("communication", "التواصل والمعرفة", "التوثيق والإعلام والشراكات", "Communications & Knowledge", "Documentation, media & outreach"),
      section(
        "partners",
        "شركاؤنا",
        "تُضاف أسماء وشعارات الجهات الشريكة بعد اعتمادها وموافقتها.",
        "Our Partners",
        "Partner organizations and logos are published upon formal approval and agreement."
      ),
    ],
    null,
    "Our Team",
    "A dedicated team and partners united around a shared development mission."
  ),

  page(
    "join",
    "التطوع والشراكات",
    "مساحة للتطوع وتقديم مقترحات التعاون والشراكة المجتمعية.",
    [
      section(
        "intro",
        "معًا نصنع أثرًا مستدامًا.",
        "شارك بخبرتك، أو اقترح مبادرة، أو افتح بابًا للتعاون المشترك مع مؤسسة مُدرجات للتنمية.",
        "Together we create lasting impact.",
        "Contribute your skills, propose a local initiative, or explore a collaboration with Mudrajat Foundation for Development."
      ),
    ],
    photos[0],
    "Volunteering & Partnerships",
    "A dedicated space for volunteering and community partnership proposals."
  ),

  page(
    "contact",
    "تواصل معنا",
    "يسعدنا تواصلكم للاستفسارات والمقترحات وفرص التعاون.",
    [
      section(
        "intro",
        "لنبقَ على تواصل.",
        "تُضاف بيانات التواصل الرسمية والعنوان وساعات العمل هنا بعد تأكيدها من المؤسسة.",
        "Stay in touch.",
        "Official contact details, office address, and working hours are updated here upon institutional confirmation."
      ),
    ],
    null,
    "Contact Us",
    "We welcome your inquiries, ideas, and opportunities for collaboration."
  ),

  page(
    "faq",
    "الأسئلة الشائعة",
    "إجابات واضحة حول المؤسسة وبرامجها وطرق التواصل.",
    [
      section(
        "programs",
        "كيف أتعرف على البرامج؟",
        "انتقل إلى صفحة برامجنا للاطلاع على مجالات العمل والتدخلات الرئيسية.",
        "How can I explore your programs?",
        "Visit the Programs page to browse our core areas of work and interventions."
      ),
      section(
        "join",
        "كيف أتطوع أو أقترح شراكة؟",
        "انتقل إلى صفحة التطوع والشراكات واملأ النموذج المخصص لاهتمامك.",
        "How can I volunteer or propose a partnership?",
        "Visit the Volunteering & Partnerships page and submit your inquiry through the form."
      ),
      section(
        "reports",
        "أين أجد التقارير والسياسات؟",
        "تُتاح التقارير السنوية وتقارير الأنشطة والسياسات والحوكمة داخل صفحة «من نحن؟» وكذلك في قسم التقارير.",
        "Where can I find reports and governance policies?",
        "Annual reports, program activity reports, and governance policies are available inside the Who We Are page as well as the Reports section."
      ),
    ],
    null,
    "Frequently Asked Questions",
    "Clear answers about the foundation, its programs, and how to connect."
  ),

  page(
    "privacy",
    "سياسة الخصوصية",
    "التزامنا بحماية بيانات الزوار والمشاركين.",
    [
      section(
        "preview",
        "حماية البيانات",
        "نحرص على التعامل مع أي بيانات تواصل بسرية تامة وعدم مشاركتها مع أي طرف ثالث دون موافقة صريحة.",
        "Data Protection",
        "We treat all contact inquiries with strict confidentiality and never share personal data with third parties without explicit consent."
      ),
      section(
        "forms",
        "استخدام النماذج",
        "تُستخدم البيانات المقدمة عبر نماذج الموقع حصرًا للرد على الاستفسارات وتنسيق فرص التعاون والتطوع.",
        "Use of Forms",
        "Information submitted through website forms is used solely to respond to inquiries and coordinate collaboration or volunteering opportunities."
      ),
    ],
    null,
    "Privacy Policy",
    "Our commitment to safeguarding visitor and participant privacy."
  ),
];

export const settings = {
  brand: "مُدرجات",
  brandEn: "Mudrajat",
  organization: "مؤسسة مُدرجات للتنمية",
  organizationEn: "Mudrajat Foundation for Development",
  logo: "/assets/logo.png",
  heroStatement:
    "مؤسسة مُدرجات للتنمية، نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.",
  heroStatementEn:
    "Mudrajat Foundation for Development — we come together around community needs, opening doors to learning, livelihoods, and shared participation in building a better future.",
  footer: "مساحة للعمل المشترك، وفرص تنمو مع الإنسان والمجتمع.",
  footerEn: "A shared space for collective action and opportunities that grow with people and communities.",
  socials: [
    { key: "x", label: "إكس (تويتر)", labelEn: "X (Twitter)", href: "https://x.com" },
    { key: "facebook", label: "فيسبوك", labelEn: "Facebook", href: "https://facebook.com" },
    { key: "instagram", label: "إنستغرام", labelEn: "Instagram", href: "https://instagram.com" },
    { key: "linkedin", label: "لينكدإن", labelEn: "LinkedIn", href: "https://linkedin.com" },
    { key: "youtube", label: "يوتيوب", labelEn: "YouTube", href: "https://youtube.com" },
  ],
  values: [
    section(
      "people",
      "الإنسان أولًا",
      "كرامة الإنسان وتكافؤ الفرص.",
      "People First",
      "Human dignity and equal opportunity at the heart of every initiative."
    ),
    section(
      "community",
      "المشاركة تصنع الفرق",
      "عمل مشترك مع المجتمع ومن أجله.",
      "Participation Makes the Difference",
      "Collective work built with the community and for the community."
    ),
    section(
      "trust",
      "الثقة تبدأ بالوضوح",
      "شفافية في العمل وتعلّم من النتائج.",
      "Trust Begins with Clarity",
      "Transparent practices and continuous learning from real outcomes."
    ),
  ],
  slides: [
    {
      image: photos[2],
      alt: "تعاون في مدرجات زراعية يمنية",
      altEn: "Community collaboration across terraced Yemeni highlands",
      label: "مع المجتمع",
      labelEn: "With the Community",
      small: "الإنسان في قلب التنمية",
      smallEn: "People at the heart of development",
      title: "خطوات صغيرة.\nفرص أوسع.",
      titleEn: "Small steps.\nWider horizons.",
      accent: "وأثر نبنيه معًا.",
      accentEn: "Impact built together.",
    },
    {
      image: photos[0],
      alt: "جلسة تعلّم جماعي",
      altEn: "Collaborative community learning workshop",
      label: "نبني القدرات",
      labelEn: "Building Capacities",
      small: "مساحة للتعلّم والمشاركة",
      smallEn: "Spaces for learning & exchange",
      title: "بالمعرفة نبدأ.",
      titleEn: "We begin with knowledge.",
      accent: "وبالمشاركة نتقدّم.",
      accentEn: "Together we move forward.",
    },
    {
      image: photos[1],
      alt: "ورشة عمل ومهارات مهنية",
      altEn: "Vocational skills and local livelihoods workshop",
      label: "نفتح الفرص",
      labelEn: "Opening Opportunities",
      small: "مهارات تتحوّل إلى عمل",
      smallEn: "Skills turning into livelihoods",
      title: "لكل مهارة فرصة.",
      titleEn: "Every skill deserves a chance.",
      accent: "ولكل خطوة أثر.",
      accentEn: "Every step creates impact.",
    },
  ],
};

export const programs = [
  {
    slug: "learning",
    title: "التعليم وبناء القدرات",
    titleEn: "Education & Capacity Building",
    summary: "فرص للتعلّم وتطوير المهارات، وبناء قدرات الأفراد للمشاركة في تنمية مجتمعهم.",
    summaryEn: "Opportunities for continuous learning, skill development, and equipping individuals to contribute to community progress.",
    image: photos[0],
    imageAlt: "ورشة تعليم وبناء قدرات",
    imageAltEn: "Education and capacity building workshop",
  },
  {
    slug: "livelihood",
    title: "التمكين الاقتصادي",
    titleEn: "Economic Empowerment",
    summary: "مبادرات لدعم المهارات المهنية وتطوير فرص العمل والمشروعات المحلية.",
    summaryEn: "Initiatives supporting vocational crafts, practical entrepreneurship, and sustainable local livelihood opportunities.",
    image: photos[1],
    imageAlt: "ورشة التمكين الاقتصادي والمهارات المهنية",
    imageAltEn: "Economic empowerment and vocational skills workshop",
  },
  {
    slug: "participation",
    title: "المشاركة المجتمعية",
    titleEn: "Community Participation",
    summary: "مساحات للحوار والتعاون، ومبادرات يشارك فيها أفراد المجتمع لتحديد احتياجاتهم والعمل عليها.",
    summaryEn: "Inclusive spaces for dialogue and cooperation where community members identify priorities and lead local solutions.",
    image: photos[2],
    imageAlt: "مبادرات المشاركة المجتمعية",
    imageAltEn: "Community participation initiative",
  },
];

const details = [
  section(
    "activities",
    "الأهداف والأنشطة",
    "تُعرض الأنشطة التفصيلية ومدة التنفيذ وموقع المبادرة وفق الخطة المعتمدة.",
    "Objectives & Activities",
    "Detailed activities, implementation timeline, and project locations aligned with approved community plans."
  ),
  section(
    "results",
    "النتائج",
    "تُوثّق النتائج والمخرجات الميدانية بعد استكمال مراحل التنفيذ والتقييم.",
    "Outcomes",
    "Documented field results and community outcomes published following implementation and review."
  ),
];

export const projects = [
  {
    slug: "skills",
    title: "مهارات تفتح آفاقًا",
    titleEn: "Skills That Open Horizons",
    category: "بناء القدرات",
    categoryEn: "Capacity Building",
    image: photos[0],
    imageAlt: "جلسة تدريبية لبناء المهارات",
    imageAltEn: "Skills development training session",
    summary: "برنامج تدريبي تطبيقي لتعزيز المهارات المهنية والعملية لدى الشباب والنساء.",
    summaryEn: "Applied training initiative strengthening practical and professional skills among youth and women.",
    sections: details,
  },
  {
    slug: "community",
    title: "مبادرات من المجتمع",
    titleEn: "Community-Led Initiatives",
    category: "المشاركة المجتمعية",
    categoryEn: "Community Participation",
    image: photos[1],
    imageAlt: "مبادرة مجتمعية للتمكين المحلي",
    imageAltEn: "Local empowerment community initiative",
    summary: "دعم المبادرات المحلية المصمّمة استجابةً لاحتياجات الأحياء والقرى.",
    summaryEn: "Supporting locally designed initiatives responding directly to neighborhood and village priorities.",
    sections: details,
  },
  {
    slug: "shared-spaces",
    title: "مساحات للعمل المشترك",
    titleEn: "Spaces for Shared Action",
    category: "المشاركة المجتمعية",
    categoryEn: "Community Participation",
    image: photos[2],
    imageAlt: "مساحة للعمل المجتمعي المشترك",
    imageAltEn: "Collaborative community work space",
    summary: "توفير بيئة تشاركية للحوار وتبادل الخبرات وتنسيق الجهود المحلية.",
    summaryEn: "Creating collaborative environments for dialogue, peer learning, and coordinated local action.",
    sections: details,
  },
];

export const articles = [
  {
    slug: "learning",
    title: "مساحة جديدة للتعلّم",
    titleEn: "A New Space for Learning",
    category: "updates",
    image: photos[0],
    imageAlt: "مساحة للتعلّم الجماعي",
    imageAltEn: "Group learning space",
    summary: "إطلاق سلسلة جلسات تطبيقية لتبادل الخبرات وتنمية المهارات المحلية.",
    summaryEn: "Launching a series of hands-on sessions for peer exchange and local skill development.",
    sections: [
      section(
        "story",
        "المشاركة تصنع البداية",
        "ملخص يوضح سياق النشاط وأهدافه والفئات المشاركة والأثر المتوقع على المجتمع المحلي.",
        "Participation Marks the Beginning",
        "An overview detailing the context, objectives, participating groups, and anticipated local impact."
      ),
    ],
  },
  {
    slug: "dialogue",
    title: "حوار حول أولويات المجتمع",
    titleEn: "Dialogue on Community Priorities",
    category: "activities",
    image: photos[1],
    imageAlt: "لقاء حواري مجتمعي",
    imageAltEn: "Community dialogue session",
    summary: "جلسة تشاورية للاستماع إلى احتياجات المجتمع وتحديد فرص التدخل المشترك.",
    summaryEn: "A consultative gathering to listen to local needs and shape collaborative interventions.",
    sections: [
      section(
        "story",
        "الحوار التشاركي",
        "تجمع اللقاءات المجتمعية مختلف الفئات لصياغة أولويات عملية وقابلة للتنفيذ.",
        "Participatory Dialogue",
        "Community gatherings bring diverse voices together to formulate practical, actionable priorities."
      ),
    ],
  },
  {
    slug: "story",
    title: "قصة مشاركة وأثر",
    titleEn: "A Story of Participation & Impact",
    category: "activities",
    image: photos[2],
    imageAlt: "توثيق أثر مجتمعي",
    imageAltEn: "Documented community impact",
    summary: "نظرة قريبة على كيفية تحوّل المبادرات الصغيرة إلى فرص مستدامة.",
    summaryEn: "A closer look at how small local initiatives evolve into lasting opportunities.",
    sections: [
      section(
        "story",
        "الأثر المستدام",
        "يبدأ الأثر الحقيقي عندما يقود أفراد المجتمع خطواتهم نحو التطوير والتعلّم.",
        "Lasting Impact",
        "True impact takes root when community members lead their own pathways toward growth and learning."
      ),
    ],
  },
];

export const resources = [
  {
    title: "التقرير السنوي",
    titleEn: "Annual Report",
    category: "reports",
    description: "ملخص شامل لإنجازات المؤسسة ومؤشرات الأداء والموارد خلال العام.",
    descriptionEn: "A comprehensive summary of the foundation's achievements, performance indicators, and annual stewardship.",
    file: null,
  },
  {
    title: "تقرير البرامج والأنشطة",
    titleEn: "Programs & Activities Report",
    category: "reports",
    description: "توثيق تفصيلي لتنفيذ البرامج الميدانية والمشاركين والنتائج المحققة.",
    descriptionEn: "Detailed documentation of field programs, participant engagement, and verified outcomes.",
    file: null,
  },
  {
    title: "السياسات والحوكمة",
    titleEn: "Policies & Governance",
    category: "reports",
    description: "الأطر التنظيمية ومدونة السلوك ومعايير الشفافية والمساءلة المؤسسية.",
    descriptionEn: "Institutional frameworks, code of conduct, and transparency and accountability standards.",
    file: null,
  },
  {
    title: "دليل تصميم المبادرات المجتمعية",
    titleEn: "Community Initiative Design Guide",
    category: "guides",
    description: "مرجع عملي خطوة بخطوة لتخطيط المبادرات المحلية بمشاركة المجتمع.",
    descriptionEn: "A practical step-by-step guide for planning local initiatives alongside community members.",
    file: null,
  },
  {
    title: "ورقة دراسة حول احتياجات التدريب المهني",
    titleEn: "Study Brief on Vocational Training Needs",
    category: "studies",
    description: "تحليل ميداني لأبرز المهارات المطلوبة لتعزيز فرص العمل المحلية.",
    descriptionEn: "Field analysis identifying high-demand vocational skills for local economic resilience.",
    file: null,
  },
  {
    title: "أداة متابعة وتقييم الأنشطة الميدانية",
    titleEn: "Field Activity Monitoring Toolkit",
    category: "tools",
    description: "نماذج مبسطة لقياس التقدم واستخلاص الدروس المستفادة.",
    descriptionEn: "Streamlined templates for tracking progress and capturing actionable field lessons.",
    file: null,
  },
];

export const fieldReports = [
  {
    slug: "community-needs-brief",
    title: "موجز تقييم احتياجات المجتمع المحلي",
    titleEn: "Local Community Needs Assessment Brief",
    period: "إصدار فصلي",
    periodEn: "Quarterly Brief",
    summary: "قراءة ميدانية لأولويات التعلّم والمهارات المهنية وفرص العمل التشاركي في المجتمعات المستهدفة.",
    summaryEn: "A field synthesis of learning priorities, vocational skills, and participatory livelihood opportunities.",
    image: photos[3],
  },
  {
    slug: "learning-impact-summary",
    title: "توثيق مخرجات ورش بناء القدرات",
    titleEn: "Capacity-Building Workshops Outcomes",
    period: "توثيق ميداني",
    periodEn: "Field Documentation",
    summary: "عرض لأبرز الدروس المستفادة وتطور مهارات المشاركين في جلسات التدريب التطبيقية.",
    summaryEn: "Highlights of lessons learned and skill progression across applied community training workshops.",
    image: photos[0],
  },
  {
    slug: "local-livelihoods-outlook",
    title: "آفاق المشروعات الصغيرة والمهن المحلية",
    titleEn: "Outlook on Small Enterprises & Local Crafts",
    period: "ورقة تحليلية",
    periodEn: "Analytical Paper",
    summary: "رصد للفرص العملية التي تدعم استدامة المبادرات الحرفية والمهنية بقيادة محلية.",
    summaryEn: "An overview of practical enablers supporting sustainable locally led craft and enterprise initiatives.",
    image: photos[1],
  },
];

export const videos = [
  {
    id: "mudrajat-story",
    title: "مُدرجات: خطوات تُبنى عليها خطوات",
    titleEn: "Mudrajat: Steps That Build a Future",
    category: "تعريفي",
    categoryEn: "Overview",
    duration: "02:45",
    poster: photos[2],
    summary: "جولة مرئية تعرّف برسالة مؤسسة مُدرجات للتنمية ومنهجيتها في العمل التشاركي مع المجتمع.",
    summaryEn: "A visual introduction to Mudrajat Foundation's mission and participatory community approach.",
    videoUrl: null,
  },
  {
    id: "learning-spaces",
    title: "من داخل ورش التعلّم وبناء القدرات",
    titleEn: "Inside Our Learning & Capacity Workshops",
    category: "التعليم وبناء القدرات",
    categoryEn: "Education & Skills",
    duration: "03:20",
    poster: photos[0],
    summary: "لقطات من جلسات التدريب العملي وتبادل الخبرات بين الميسّرين والمشاركين.",
    summaryEn: "Highlights from hands-on training sessions and peer learning exchanges among facilitators and participants.",
    videoUrl: null,
  },
  {
    id: "craft-livelihoods",
    title: "مهارات مهنية تصنع فرص عمل مستدامة",
    titleEn: "Vocational Skills Creating Sustainable Livelihoods",
    category: "التمكين الاقتصادي",
    categoryEn: "Economic Empowerment",
    duration: "04:10",
    poster: photos[1],
    summary: "قصص ملهمة لتحوّل المهارات الحرفية والمهنية إلى مصادر دخل ومشروعات محلية.",
    summaryEn: "Inspiring journeys of traditional crafts and vocational skills growing into local enterprises.",
    videoUrl: null,
  },
  {
    id: "community-dialogue-video",
    title: "حوارات مجتمعية لصياغة الأولويات",
    titleEn: "Community Dialogues Shaping Priorities",
    category: "المشاركة المجتمعية",
    categoryEn: "Community Participation",
    duration: "03:05",
    poster: photos[3],
    summary: "كيف يجتمع أفراد المجتمع لتحديد احتياجاتهم وتصميم مبادرات عملية مشتركة.",
    summaryEn: "How community members gather to identify shared needs and co-design practical local initiatives.",
    videoUrl: null,
  },
];

export const gallery = [
  {
    id: "terraces-work",
    image: photos[2],
    title: "العمل التشاركي في الميدان",
    titleEn: "Collaborative Field Work",
    caption: "تعاون مجتمعي يجمع بين الخبرة المحلية والعمل المشترك في المدرجات.",
    captionEn: "Community members combining local knowledge and teamwork across highland terraces.",
    category: "community",
    categoryLabel: "المشاركة المجتمعية",
    categoryLabelEn: "Community",
  },
  {
    id: "learning-table",
    image: photos[0],
    title: "ورشة التعلّم وبناء القدرات",
    titleEn: "Learning & Capacity Workshop",
    caption: "جلسة عمل تفاعلية لتبادل المعرفة وتطوير المهارات التطبيقية.",
    captionEn: "An interactive learning session focused on knowledge exchange and practical skill-building.",
    category: "learning",
    categoryLabel: "التعليم",
    categoryLabelEn: "Learning",
  },
  {
    id: "livelihood-sewing",
    image: photos[1],
    title: "ورشة التمكين المهني والحرفي",
    titleEn: "Vocational & Craft Empowerment",
    caption: "تطوير المهارات الحرفية وفتح آفاق جديدة للمشروعات المحلية.",
    captionEn: "Strengthening craft skills and opening new pathways for locally led micro-enterprises.",
    category: "livelihood",
    categoryLabel: "التمكين الاقتصادي",
    categoryLabelEn: "Livelihoods",
  },
  {
    id: "dialogue-circle",
    image: photos[3],
    title: "جلسة تشاور مجتمعية",
    titleEn: "Community Consultation Session",
    caption: "مساحة مفتوحة للاستماع إلى أولويات المجتمع وصياغة المبادرات معًا.",
    captionEn: "An open space for listening to community priorities and co-creating local initiatives.",
    category: "community",
    categoryLabel: "المشاركة المجتمعية",
    categoryLabelEn: "Community",
  },
  {
    id: "youth-digital",
    image: photos[4],
    title: "تطوير مهارات الشباب",
    titleEn: "Youth Skills & Innovation",
    caption: "تمكين الشباب بالمهارات العملية والرقمية لمواكبة متطلبات العمل.",
    captionEn: "Equipping youth with practical and digital skills for emerging work opportunities.",
    category: "learning",
    categoryLabel: "التعليم",
    categoryLabelEn: "Learning",
  },
  {
    id: "highland-terraces",
    image: photos[5],
    title: "مُدرجات مستدامة",
    titleEn: "Sustainable Terraces",
    caption: "إلهام الهوية: خطوات متدرجة تبني أثرًا راسخًا ومستدامًا.",
    captionEn: "Inspiration behind our name: terraced steps building resilient, lasting impact.",
    category: "livelihood",
    categoryLabel: "التمكين الاقتصادي",
    categoryLabelEn: "Livelihoods",
  },
];
