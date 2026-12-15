// Section keys are also used in links that visitors can bookmark.
const sections = {
  about: [
    ['intro', 'التعريف بالمؤسسة'], ['vision', 'رؤيتنا'], ['mission', 'رسالتنا'],
    ['values', 'قيمنا'], ['method', 'منهجيتنا']
  ],
  projects: [['programs', 'مجالات العمل والتدخلات'], ['list', 'المشاريع']],
  knowledge: [['guides', 'الأدلة'], ['studies', 'الدراسات'], ['reports', 'التقارير'], ['tools', 'الأدوات']],
  news: [['updates', 'أخبار المؤسسة'], ['activities', 'الأنشطة'], ['partnerships', 'الشراكات']]
};

function destination() {
  const [page, section] = location.hash.slice(1).split('/');
  return { page: page || 'home', section };
}

function subsectionLinks(page) {
  return sections[page].map(([key, label]) => {
    const href = key === 'programs' ? '#programs' : '#' + page + '/' + key;
    return '<a href="' + href + '">' + label + '</a>';
  }).join('');
}

function sectionLinks(page) {
  return '<nav class="section-links" aria-label="أقسام الصفحة">' + subsectionLinks(page) + '</nav>';
}

function sectionHeading(key, title, level = 2) {
  return '<h' + level + ' id="section-' + key + '" tabindex="-1">' + title + '</h' + level + '>';
}

function reachDestination() {
  const {section} = destination();
  const target = section && document.getElementById('section-' + section);
  if (target) {
    target.focus({preventScroll:true});
    target.scrollIntoView({block:'start',behavior:'instant'});
  } else {
    window.scrollTo({top:0,behavior:'instant'});
  }
}

function activePrimary(page) {
  if (['programs', 'project'].includes(page)) return 'projects';
  if (page === 'reports') return 'knowledge';
  if (page === 'article') return 'news';
  return page;
}

function primaryLinks(page) {
  return ['about', 'projects', 'knowledge', 'news'].map(key => {
    const active = activePrimary(page) === key;
    const attributes = active ? ' class="current" aria-current="' + (key === page ? 'page' : 'location') + '"' : '';
    return `<div class="nav-group">
      <div class="nav-trigger">
        <a href="#${key}"${attributes}>${pages[key]}</a>
        <button type="button" class="sub-toggle" aria-expanded="false"
          aria-controls="submenu-${key}" aria-label="أقسام ${pages[key]}"></button>
      </div>
      <div class="sub-panel" id="submenu-${key}" hidden>${subsectionLinks(key)}</div>
    </div>`;
  }).join('');
}

function knowledgePage() {
  const empty = {
    guides:'ستظهر هنا الأدلة الإرشادية عند نشرها.',
    studies:'ستظهر هنا الدراسات عند نشرها.',
    tools:'ستظهر هنا الأدوات والنماذج العملية عند نشرها.'
  };
  return heading('مركز المعرفة', 'الأدلة والدراسات والتقارير والأدوات التي تتيحها المؤسسة.')
    + sectionLinks('knowledge')
    + sections.knowledge.map(([key, label]) => {
      const content = key === 'reports'
        ? '<a class="program-link" href="#reports">استعرض التقارير والوثائق</a>'
        : '<p>' + empty[key] + '</p>';
      return '<section class="topic-section">' + sectionHeading(key, label) + content + '</section>';
    }).join('');
}

function newsPage() {
  return heading('أخبار', 'تابع أخبار المؤسسة وأنشطتها وشراكاتها.') + sectionLinks('news')
    + '<section class="topic-section">' + sectionHeading('updates', 'أخبار المؤسسة')
    + cards(['مساحة جديدة للتعلّم'], 'article', true) + '</section>'
    + '<section class="topic-section">' + sectionHeading('activities', 'الأنشطة')
    + '<div class="cards">'
    + [['dialogue', 'حوار حول أولويات المجتمع'], ['story', 'قصة مشاركة وأثر']].map(([key, title]) =>
      '<a class="card" href="#article/' + key + '"><div class="mini-art"></div><span class="tag">نموذج توضيحي</span><h3>' + title + '</h3></a>'
    ).join('') + '</div></section>'
    + '<section class="topic-section">' + sectionHeading('partnerships', 'الشراكات')
    + '<p>ستظهر هنا أخبار الشراكات ومبادرات التعاون عند نشرها.</p></section>';
}
