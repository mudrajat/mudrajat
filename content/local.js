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
        "نسهم في تحسين حياة الأفراد والمجتمعات، ونُولي أولوية لدعم الفئات الأكثر تأثراً بالفقر والتهميش والنزاعات وتعزيز أطر حمايتها، ونعمل على تأهيل الكوادر المحلية وبناء قدرات المؤسسات، وتوظيف المعرفة والتكنولوجيا والشراكات لتمكين المجتمعات من ابتكار حلول مستدامة تعالج مشكلاتها من جذورها.",
        "Development begins with people.\nAnd grows through shared action.",
        "We contribute to improving the lives of individuals and communities, giving priority to supporting the groups most affected by poverty, marginalization, and conflict while strengthening their protection frameworks. We work to train local personnel, build institutional capacities, and harness knowledge, technology, and partnerships to empower communities to innovate sustainable solutions that address their challenges at the root."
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
    "من نحن",
    "مؤسسة مُدرجات للتنمية",
    [
      section(
        "intro",
        "التعريف بالمؤسسة",
        `مؤسسة مدرجات للتنمية، هي مؤسسة تنموية يمنية غير ربحية، مُستقلة، تسعى للعمل من أجل الإسهام في التغيير الإيجابي لحياة ملايين الأشخاص من الفئات الفقيرة والهشة والضعيفة، ومن ضحايا النزاعات المسلحة وحالات الإضطرابات وعدم الإستقرار وإنهيار أطر الحماية القانونية والمجتمعية، والعمل الإستراتيجي والتراكمي، على معالجة أسباب نشوء تلك الأوضاع، وأسباب استمراريتها، من خلال الإسهام في إيجاد مسارات مؤسسية خلاقة، تركز على الإستثمار طويل الأجل، في تأهيل وبناء قدرات أجيال جديدة من الكوادر المحلية المحترفة، وزيادة معارفهم، وتعزيز دورهم، لتمكينهم من منهجيات طرح الأسئلة الدقيقة حول مختلف الإشكاليات التي تواجه مجتمعاتهم، ومن معرفة وفهم كافة الحقائق المتصلة بواقعهم، والمشاركة في ابتكار حلول فعالة للقضاء على المشكلات التي تقوض حياتهم، وفي كافة مسارات العمل على إنجاز تلك الحلول، عبر بُنى مؤسسية، مُتخصصة، قوية ومتماسكة، تعمل طبقاً لأفضل مباديء ومعايير الحوكمة والإدارة الجيدة.

وفي عملها الهادف إلى خدمة قضايا الملايين من الفئات المهمشة والضعيفة وضحايا النزاعات المسلحة، تركز مؤسسة مدرجات، بدرجة رئيسية، على جُملة من الأولويات، أهمها: مسائل البناء المؤسسي والحوكمة والإدارة الجيدة، وعلى الشفافية ومكافحة الفساد والمساءلة، وعلى التعليم، وبناء القدرات، وعلى تعزيز سيادة القانون والعدالة وحقوق الإنسان وأطر الحماية، وعلى الإعلام المستقل ووسائل المعرفة والوعي، وعلى قضايا البيئة والطاقة النظيفة، وعلى التحول الرقمي والتكنولوجيا.

ومن أجل ضمان استدامة أثر تدخلاتها، تسعى مؤسسة مدرجات، إلى الإستفادة القصوى من الخبرات والمعارف الدولية المتراكمة في مجالات مكافحة الفقر وحل النزاعات وبناء السلام وتحقيق التنمية المستدامة، ومن كافة الموارد والشراكات العالمية المتاحة للعمل عليها، بالتوازي مع تعزيز وتوطين الملكية المجتمعية المحلية، المؤسسية والبرامجية والفردية.

وتستلهم مؤسسة مدرجات، إسمها، من إرث اليمنيين القدامى، نساءً ورجالاً، اللذين سعوا في طريق صعب، وتحدٍ بدا فيه استخراج الحبوب من قلب الصخر أمراً بالغ الاستحالة، فعملوا على تطويع الجبال الوعرة للزراعة، وقدموها بذلك الشكل الهندسي المبهر، لذلك، فالمدرجات الزراعية التي تتميز بها مختلف مناطق اليمن، ليست مجرد أثر تاريخي عابر، بل هي رسالة لملايين اليمنيات واليمنيين، بأن إرادة الإنسان ليست قادرة على تجاوز التحديات والصعوبات والإشكاليات، وحلها، وحسب، بل أبعد من ذلك، قادرة على تحويلها إلى فرص للتنمية والإزدهار.`,
        "About the Foundation",
        `Madrajat Development Foundation is an independent, non-profit Yemeni development organization that seeks to contribute to positive change in the lives of millions of people from poor, vulnerable, and marginalized groups, as well as victims of armed conflicts, situations of unrest and instability, and the collapse of legal and social protection frameworks. It engages in strategic and cumulative work to address the root causes of these conditions, and the reasons for their persistence, by contributing to the creation of innovative institutional approaches that focus on long-term investment in the training and capacity-building of new generations of professional local personnel, expanding their knowledge, and strengthening their role, to enable them to ask precise questions about the various issues facing their communities, to know and understand all the facts related to their reality, and to participate in devising effective solutions to eliminate the problems that undermine their lives, and in all stages of implementing those solutions, through specialized, strong, and cohesive institutional structures that operate in accordance with the best principles and standards of good governance and management.

In its work aimed at serving the causes of millions of marginalized and vulnerable groups and victims of armed conflict, the Madarajat Foundation focuses primarily on a set of priorities, the most important of which are: institutional development, governance, and good management; transparency, anti-corruption, and accountability; education and capacity building; strengthening the rule of law, justice, human rights, and protection frameworks; independent media and means of knowledge and awareness; environmental issues and clean energy; and digital transformation and technology.

To ensure the sustainability of its impact, the Madarajat Foundation seeks to make the most of accumulated international expertise and knowledge in the fields of poverty alleviation, conflict resolution, peacebuilding, and sustainable development, as well as all available global resources and partnerships to advance these goals, while simultaneously strengthening and localizing community ownership at the local, institutional, programmatic, and individual levels.

The Madrajat Foundation draws its name from the legacy of the ancient Yemenis—both women and men—who embarked on a difficult journey, a challenge in which extracting grain from the heart of the rock seemed utterly impossible. They worked to tame the rugged mountains for agriculture, shaping them into this dazzling geometric form. Therefore, the agricultural terraces that characterize various regions of Yemen are not merely a fleeting historical relic; rather, they are a message to millions of Yemenis—both men and women—that human will is not only capable of overcoming challenges, difficulties, and problems and resolving them, but goes even further: it is capable of transforming them into opportunities for development and prosperity.`
      ),
      section(
        "vision",
        "رؤيتنا",
        "تنمية مستدامة تقودها مجتمعات مُمكّنة ومؤسسات فاعلة.",
        "Our Vision",
        "Sustainable development led by empowered communities and effective institutions."
      ),
      section(
        "mission",
        "رسالتنا",
        "نسهم في تحسين حياة الأفراد والمجتمعات، ونُولي أولوية لدعم الفئات الأكثر تأثراً بالفقر والتهميش والنزاعات وتعزيز أطر حمايتها، ونعمل على تأهيل الكوادر المحلية وبناء قدرات المؤسسات، وتوظيف المعرفة والتكنولوجيا والشراكات لتمكين المجتمعات من ابتكار حلول مستدامة تعالج مشكلاتها من جذورها.",
        "Our Mission",
        "We contribute to improving the lives of individuals and communities, giving priority to supporting the groups most affected by poverty, marginalization, and conflict and strengthening their protection frameworks. We work to train local personnel, build institutional capacities, and harness knowledge, technology, and partnerships to empower communities to innovate sustainable solutions that address their challenges at the root."
      ),
      section("values", "المبادئ والقيم", "", "Principles and Values", ""),
      section(
        "code-of-conduct",
        "مدونة السلوك",
        `تشكل مدونة سلوك مؤسسة مُدرجات للتنمية، إطاراً مرجعياً للقيم الأساسية للمؤسسة، التي تحتكم إليها في كافة جوانب عملها، على نحو يتسم بالفاعلية والكفاءة والشفافية ويخضع للمساءلة من خلال تعزيز ودعم أعلى المعايير التنظيمية والمبادئ والقواعد الأخلاقية.

وتُعرف هذه المدونة القيم والمبادئ الأساسية لمؤسسة مُدرجات للتنمية، كمحددات أساسية تحكم كافة لوائح المؤسسة وسياساتها وإجراءاتها وعملياتها.`,
        "Code of Conduct",
        `The Code of Conduct of the Mudarajat Development Foundation serves as a reference framework for the Foundation's core values, which guide it in all aspects of its work, in a manner characterized by effectiveness, efficiency, and transparency, and subject to accountability through the promotion and support of the highest organizational standards, principles, and ethical norms.

This Code defines the core values and principles of Mudarajat Development Foundation as fundamental guidelines governing all of the organization's regulations, policies, procedures, and operations.`,
        {
          buttonLabel: "قراءة مدونة السلوك الكاملة",
          buttonLabelEn: "Read the Full Code of Conduct",
          buttonHref: "/code-of-conduct/",
        }
      ),
      section(
        "method",
        "نهجنا التنموي",
        `نستلهم نهجنا التنموي من إرث المدرجات الزراعية اليمنية، التي تجسّد قدرة الإنسان على فهم بيئته، وتوظيف مواردها، وتحويل تحدياتها إلى فرص من خلال المعرفة والعمل التراكمي.

ومن هذا المنطلق، يرتكز نهج مُدرجات على فهم تعقيدات الواقع المحلي، والبناء على القدرات القائمة، وتكامل المعرفة والخبرات، وتطوير حلول تشاركية قابلة للتكيف والاستدامة.

• فهم السياق وتحليل الجذور
الانطلاق من الأسئلة الدقيقة وتحليل البيانات والاحتياجات والقدرات المحلية، لفهم الأسباب الكامنة وراء التحديات والعوامل المؤثرة في استمرارها.

• التصميم التشاركي والابتكار
إشراك المجتمعات والمؤسسات المحلية في تحديد الأولويات وابتكار الحلول وتصميم التدخلات، بالاستفادة من المعرفة والتكنولوجيا والخبرات المحلية والدولية.

• بناء القدرات وتعزيز الملكية المحلية
البناء على الخبرات والموارد القائمة، وتطوير قدرات الأفراد والمؤسسات، وتعزيز دورهم في صنع القرار وقيادة التغيير.

• التنفيذ المرن وإدارة المخاطر
ربط التخطيط بالنتائج والموارد، ومراعاة متغيرات السياق، وإدارة المخاطر، وتكييف التدخلات استناداً إلى الأدلة والمستجدات، بما يعزز جودة التنفيذ وكفاءته.

• التعلم واستدامة التغيير
توظيف نتائج المتابعة والتقييم والمعرفة المتولدة عن الممارسة في تحسين التدخلات، ونقل الخبرات، وتعزيز قدرة المجتمعات والمؤسسات المحلية على استدامة النتائج وتطويرها.`,
        "Our Development Approach",
        `We draw inspiration for our development approach from the legacy of Yemen's agricultural terraces, which embody human capacity to understand the environment, harness its resources, and turn challenges into opportunities through knowledge and cumulative effort.

From this perspective, Mudarajat's approach is grounded in understanding the complexities of the local reality, building on existing capacities, integrating knowledge and expertise, and developing participatory solutions that are adaptable and sustainable.

• Understanding Context and Analyzing Root Causes
Starting with precise questions and analyzing local data, needs, and capacities to understand the underlying causes of challenges and the factors sustaining them.

• Participatory Design and Innovation
Engaging local communities and institutions in identifying priorities, innovating solutions, and designing interventions by drawing on knowledge, technology, and local and international expertise.

• Capacity Building and Strengthening Local Ownership
Building on existing expertise and resources, developing the capacities of individuals and institutions, and strengthening their role in decision-making and leading change.

• Adaptive Implementation and Risk Management
Linking planning to results and resources, accounting for contextual shifts, managing risks, and adapting interventions based on evidence and emerging realities to enhance implementation quality and efficiency.

• Learning and Sustaining Change
Applying monitoring and evaluation findings and practice-based knowledge to improve interventions, transfer expertise, and strengthen the ability of local communities and institutions to sustain and advance results.`
      ),
      section(
        "governance",
        "الحوكمة والشفافية",
        `تؤمن مدرجات بأن الحوكمة الرشيدة والشفافية والمساءلة من الركائز الأساسية لبناء مؤسسات فاعلة ومستدامة تحظى بثقة المجتمعات والشركاء.

وتلتزم بتطوير أنظمتها وممارساتها المؤسسية وفقاً لمبادئ الإدارة الرشيدة، بما يضمن وضوح الأدوار والمسؤوليات، ونزاهة اتخاذ القرارات، وكفاءة إدارة الموارد، وتعزيز الرقابة والمساءلة، مع مراعاة خصوصية السياق المحلي والاستفادة من الخبرات والممارسات الدولية.

وفي إطار التزامها بالشفافية، تحرص مُدرجات على إتاحة المعلومات المتعلقة بأعمالها وأدائها المؤسسي وإدارة مواردها، وتعزيز ثقافة التعلم والتحسين المستمر.`,
        "Governance & Transparency",
        `Mudarajat believes that good governance, transparency, and accountability are essential pillars for building effective, sustainable institutions that earn the trust of communities and partners.

It is committed to developing its institutional systems and practices in accordance with the principles of good management—ensuring clarity of roles and responsibilities, integrity in decision-making, efficient resource management, and strengthened oversight and accountability, while respecting the specificities of the local context and drawing on international expertise and practices.

As part of its commitment to transparency, Mudarajat is keen to make information related to its work, institutional performance, and resource management accessible, while fostering a culture of continuous learning and improvement.`
      ),
      section(
        "philosophy",
        "فلسفتنا التنموية",
        `نؤمن في مُدرجات بأن التنمية المستدامة عملية تراكمية تنطلق من فهم عميق للواقع المحلي وجذور تحدياته، ومن قدرة المجتمعات على تحديد أولوياتها وابتكار الحلول وقيادة التغيير.

وتقوم فلسفتنا على الاستثمار طويل الأمد في الإنسان والمؤسسات، من خلال تأهيل أجيال من الكوادر المحلية، وتعزيز قدرات المؤسسات، وربط المعرفة والخبرات المحلية بالتجارب والممارسات العالمية، بما يمكّن المجتمعات من تحويل تحدياتها إلى فرص للتنمية، ويعزز قدرتها على استدامة ما تحققه من تغيير.`,
        "Our Development Philosophy",
        `At Mudarajat, we believe that sustainable development is a cumulative process grounded in a deep understanding of the local context and the root causes of its challenges, as well as the ability of communities to define their priorities, innovate solutions, and lead change.

Our philosophy is built on long-term investment in people and institutions—by training generations of local personnel, strengthening institutional capacities, and connecting local knowledge and expertise with global experiences and practices, enabling communities to transform their challenges into opportunities for development and sustain the change they achieve.`
      ),
      section(
        "priorities",
        "أولوياتنا التنموية",
        "تنطلق أولويات مُدرجات التنموية من فهم الترابط بين التحديات الاجتماعية والاقتصادية والمؤسسية والبيئية التي تواجه المجتمعات المحلية، وما تتيحه المعرفة والتكنولوجيا والشراكات من فرص لمعالجتها. وتتسم هذه الأولويات بالمرونة والاستجابة للتحولات في السياق المحلي والاحتياجات المتجددة للمجتمعات.",
        "Our Development Priorities",
        "Mudarajat's development priorities stem from understanding the interconnection between the social, economic, institutional, and environmental challenges facing local communities, and the opportunities offered by knowledge, technology, and partnerships to address them. These priorities are flexible and responsive to shifts in the local context and the evolving needs of communities.",
        {
          type: "cards",
          items: [
            {
              title: "الحوكمة والنزاهة والمساءلة",
              titleEn: "Governance, Integrity & Accountability",
              body: "تعزيز مبادئ الحوكمة والإدارة الرشيدة، وترسيخ ثقافة الشفافية والمساءلة، ومكافحة الفساد، وتطوير الممارسات المؤسسية التي تعزز النزاهة وكفاءة إدارة الموارد.",
              bodyEn:
                "Promoting the principles of good governance and sound management, instilling a culture of transparency and accountability, combating corruption, and developing institutional practices that reinforce integrity and efficient resource management.",
            },
            {
              title: "التعليم وتنمية القدرات",
              titleEn: "Education & Capacity Development",
              body: "تعزيز فرص الوصول إلى التعليم الجيد والتعلم المستمر، وتنمية المعارف والمهارات، وتأهيل أجيال من الكوادر المحلية القادرة على الابتكار والمشاركة في قيادة التنمية.",
              bodyEn:
                "Expanding access to quality education and lifelong learning, developing knowledge and skills, and training generations of local personnel capable of innovating and participating in leading development.",
            },
            {
              title: "العدالة وحقوق الإنسان والحماية",
              titleEn: "Justice, Human Rights & Protection",
              body: "تعزيز سيادة القانون والوصول إلى العدالة، وصون حقوق الإنسان، وتقوية أطر الحماية القانونية والمجتمعية، مع إيلاء أولوية للفئات الأكثر تأثراً بالفقر والتهميش والنزاعات.",
              bodyEn:
                "Strengthening the rule of law and access to justice, upholding human rights, and reinforcing legal and community protection frameworks, with priority given to groups most affected by poverty, marginalization, and conflict.",
            },
            {
              title: "الحد من الفقر وبناء السلام",
              titleEn: "Poverty Reduction & Peacebuilding",
              body: "الإسهام في معالجة الأسباب الجذرية للفقر والتهميش، وتعزيز قدرة المجتمعات على الصمود والتعافي، ودعم التماسك الاجتماعي ومسارات بناء السلام.",
              bodyEn:
                "Contributing to addressing the root causes of poverty and marginalization, strengthening community resilience and recovery, and supporting social cohesion and peacebuilding pathways.",
            },
            {
              title: "الإعلام المستقل والوصول إلى المعرفة",
              titleEn: "Independent Media & Access to Knowledge",
              body: "دعم الإعلام المستقل، وتعزيز الوصول إلى المعلومات والمعرفة الموثوقة، وتنمية الوعي المجتمعي والمشاركة المستنيرة في الشأن العام.",
              bodyEn:
                "Supporting independent media, strengthening access to reliable information and knowledge, and fostering public awareness and informed civic participation.",
            },
            {
              title: "البيئة والطاقة النظيفة",
              titleEn: "Environment & Clean Energy",
              body: "تعزيز حماية البيئة والإدارة المستدامة للموارد الطبيعية، وتشجيع الحلول المبتكرة في مجالات الطاقة النظيفة والتكيف مع التغيرات المناخية.",
              bodyEn:
                "Promoting environmental protection and sustainable management of natural resources, and encouraging innovative solutions in clean energy and climate change adaptation.",
            },
            {
              title: "التكنولوجيا والتحول الرقمي",
              titleEn: "Technology & Digital Transformation",
              body: "توظيف التكنولوجيا والابتكار الرقمي في تطوير المؤسسات، وتحسين الوصول إلى الخدمات والمعرفة، وتعزيز قدرة الأفراد والمجتمعات على الاستفادة من فرص التحول الرقمي.",
              bodyEn:
                "Harnessing technology and digital innovation to develop institutions, improve access to services and knowledge, and strengthen the capacity of individuals and communities to benefit from digital transformation opportunities.",
            },
          ],
        }
      ),
    ],
    null,
    "Who We Are",
    "Mudarajat Development Foundation"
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
        "تُتاح التقارير والوثائق المؤسسية ضمن قسم الحوكمة والشفافية في صفحة «من نحن» وكذلك في قسم التقارير.",
        "Where can I find reports and governance policies?",
        "Institutional reports and governance policies are available under Governance & Transparency on the Who We Are page as well as in the Reports section."
      ),
    ],
    null,
    "Frequently Asked Questions",
    "Clear answers about the foundation, its areas of work, and how to connect."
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
  brand: "مُدرجات للتنمية",
  brandEn: "Mudrajat Development",
  organization: "مؤسسة مُدرجات للتنمية",
  organizationEn: "Mudarajat Development Foundation",
  logo: "/assets/logo.png",
  heroStatement:
    "مؤسسة مُدرجات للتنمية — تنمية مستدامة تقودها مجتمعات مُمكّنة ومؤسسات فاعلة.",
  heroStatementEn:
    "Mudarajat Development Foundation — sustainable development led by empowered communities and effective institutions.",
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
      "ethics-integrity",
      "الأخلاقية والنزاهة",
      "الالتزام بأعلى المعايير الأخلاقية ومكافحة الفساد ومنع تضارب المصالح في كافة العمليات.",
      "Ethics & Integrity",
      "Adhering to the highest ethical standards, preventing corruption, and avoiding conflicts of interest across all operations."
    ),
    section(
      "fairness-equality",
      "العدالة والمساواة",
      "الإنصاف وتكافؤ الفرص وعدم التمييز، والالتزام بالمساواة بين الجنسين وتمكين النساء.",
      "Fairness & Gender Equality",
      "Justice, equal opportunity, non-discrimination, and continuous commitment to gender equality and women's empowerment."
    ),
    section(
      "accountability-transparency",
      "المساءلة والشفافية",
      "تقييم وتدقيق منهجي، وانفتاح في إتاحة المعلومات حول الأداء والموارد وصنع القرار.",
      "Accountability & Transparency",
      "Systematic evaluation and audit, and openness in providing clear, timely information on performance, resources, and decision-making."
    ),
    section(
      "localization-participation",
      "التوطين والتشاركية",
      "توطين أفضل المعايير والممارسات، والتشاور المستمر مع المجتمعات المحلية في جميع مراحل العمل.",
      "Localization & Participation",
      "Localizing best standards and practices and maintaining ongoing consultations with communities across every stage of work."
    ),
    section(
      "safeguarding-do-no-harm",
      "الصون واللاضرر",
      "الوقاية الصارمة من أي أذى، وحفظ كرامة الأفراد وحماية الفئات الضعيفة والمهمشة.",
      "Safeguarding & Do No Harm",
      "Strict prevention of potential harm, preserving human dignity, and protecting vulnerable and marginalized groups."
    ),
    section(
      "independence-impartiality",
      "الاستقلالية والحياد",
      "الحفاظ على استقلالية العمل وموضوعيته ونبذ العنف والامتثال للقوانين والصالح العام.",
      "Independence & Impartiality",
      "Preserving operational independence and objectivity, rejecting violence, and complying with laws and the public interest."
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
    title: "مُدرجات للتنمية: خطوات تُبنى عليها خطوات",
    titleEn: "Mudrajat Development: Steps That Build a Future",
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
