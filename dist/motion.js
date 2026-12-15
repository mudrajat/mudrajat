/* Enhances the existing fourteen routes without replacing their content. */
const imageAssets=['learning-workshop','livelihood-workshop','community-terraces'];
const imageDescriptions=['جلسة تعلّم جماعي','ورشة عمل ومهارات مهنية','تعاون في مدرجات زراعية يمنية'];
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
let revealObserver,slideTimer,heroObserver,currentSlide=0,paused=false,heroVisible=true;
const scenes=[
 {image:'community-terraces',label:'مع المجتمع',small:'الإنسان في قلب التنمية',title:'خطوات صغيرة.<br>فرص أوسع.<br><em>وأثر نبنيه معًا.</em>',copy:'من المجتمع، ومع المجتمع. نفتح مساحة للتعلّم والمشاركة، ونحوّل الأفكار إلى خطوات تنموية ملموسة.',link:'about',button:'تعرّف على مدرجات'},
 {image:'learning-workshop',label:'نبني القدرات',small:'مساحة للتعلّم والمشاركة',title:'بالمعرفة نبدأ.<br><em>وبالمشاركة نتقدّم.</em>',copy:'فرص للتعلّم وتبادل الخبرات. لأن تنمية المجتمع تبدأ بقدرة أفراده على صنع فرصهم.',link:'programs',button:'اكتشف برامجنا'},
 {image:'livelihood-workshop',label:'نفتح الفرص',small:'مهارات تتحوّل إلى عمل',title:'لكل مهارة فرصة.<br><em>ولكل خطوة أثر.</em>',copy:'أفكار تنمو بالتعاون، ومهارات تفتح آفاقًا جديدة للعمل والمبادرات المحلية.',link:'projects',button:'استكشف المشاريع'}
];
function cinema(){return `<section class="cinema" aria-label="مدرجات: الإنسان والتنمية" aria-roledescription="عرض شرائح">${scenes.map((s,i)=>`<div class="cinema-scene ${i===0?'is-active':''}" aria-hidden="${i!==0}" ${i?'inert':''}><img class="cinema-visual" src="assets/${s.image}.jpg" alt="${i===0?imageDescriptions[2]:imageDescriptions[i-1]} — صورة مولّدة توضيحية" ${i===0?'fetchpriority="high"':'loading="eager"'} width="1672" height="941"><div class="cinema-copy"><div><span class="eyebrow">مؤسسة مدرجات للتنمية</span><${i?'h2':'h1'}>${s.title}</${i?'h2':'h1'}><p>${s.copy}</p><div class="actions"><a class="btn gold" href="#${s.link}">${s.button}</a><a class="btn line" href="#join">شارك معنا</a></div></div></div></div>`).join('')}<span class="image-disclosure">صورة مولّدة لتوضيح التصميم</span><div class="cinema-bottom"><div class="scene-tabs" role="group" aria-label="اختيار المشهد">${scenes.map((s,i)=>`<button class="scene-tab" data-scene="${i}" aria-pressed="${i===0}">${s.label}<small>${s.small}</small></button>`).join('')}</div><button class="motion-toggle" aria-pressed="false">إيقاف الحركة</button></div></section><div class="home-intro"><div><span class="eyebrow">خطوة تُبنى عليها خطوات</span><h2>التنمية تبدأ بالإنسان.<br>وتكبر بالعمل المشترك.</h2></div><p>مؤسسة مجتمع مدني محلية تنموية. نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.</p></div>`;}
function setScene(index){currentSlide=index;document.querySelectorAll('.cinema-scene').forEach((el,i)=>{const active=i===index;el.classList.toggle('is-active',active);el.setAttribute('aria-hidden',String(!active));el.inert=!active;});document.querySelectorAll('[data-scene]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===index)));}
function restartSlides(){clearInterval(slideTimer);if(!paused&&!reduceMotion.matches&&heroVisible&&!document.hidden)slideTimer=setInterval(()=>setScene((currentSlide+1)%scenes.length),8500);}
function pauseSlides(){paused=true;clearInterval(slideTimer);const b=document.querySelector('.motion-toggle');if(b){b.textContent='تشغيل الحركة';b.setAttribute('aria-pressed','true');}}
function enhance(){
 document.documentElement.style.setProperty('--screen-width',document.documentElement.clientWidth+'px');
 clearInterval(slideTimer);revealObserver?.disconnect();heroObserver?.disconnect();currentSlide=0;paused=reduceMotion.matches;
 const page=destination().page;
 const oldHero=document.querySelector('.mhero');if(oldHero)oldHero.outerHTML=cinema();
 document.querySelectorAll('#content .mphoto').forEach((img,i)=>{const row=img.closest('.program-row');let n=row?Array.from(row.parentElement.children).indexOf(row)%3:i%3;img.src=`assets/${imageAssets[n]}.jpg`;img.alt=imageDescriptions[n]+' — صورة مولّدة توضيحية';img.loading='lazy';img.decoding='async';img.width=1672;img.height=941;});
 document.querySelectorAll('#content .art').forEach(el=>el.outerHTML=`<img class="photo-art" src="assets/${page==='about'?'community-terraces':'learning-workshop'}.jpg" alt="مشهد تنموي مولّد لتوضيح التصميم" width="1672" height="941">`);
 document.querySelectorAll('#content .mini-art').forEach((el,i)=>{el.innerHTML=`<img class="mphoto" src="assets/${imageAssets[i%3]}.jpg" alt="${imageDescriptions[i%3]} — صورة مولّدة توضيحية" loading="lazy">`;});
 if(['programs','projects','news','join'].includes(page)){const head=document.querySelector('.page-head');const img=page==='projects'?'livelihood-workshop':page==='news'?'community-terraces':'learning-workshop';head?.insertAdjacentHTML('afterend',`<figure class="inner-cover"><img src="assets/${img}.jpg" alt="صورة توضيحية مولّدة عن التنمية والمشاركة" width="1672" height="941"><figcaption>صورة مولّدة لتوضيح التصميم</figcaption></figure>`);}
 if(page!=='home'&&!document.querySelector('.refnote'))document.querySelector('#content>.wrap')?.insertAdjacentHTML('beforeend','<p class="refnote">الصور مولّدة بالذكاء الاصطناعي لتوضيح التصميم، ولا توثّق أنشطة فعلية للمؤسسة.</p>');

 document.querySelector('.menu').setAttribute('aria-expanded','false');
 if(!reduceMotion.matches&&'IntersectionObserver' in window){revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove('is-pending');revealObserver.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('#content .section-top,#content .program-row,#content .card,#content .overlap,#content .media-panel .split,#content .home-intro,#content .list-row,#content .inner-cover,#content form,#content .portrait-card').forEach((el,i)=>{el.classList.add('scroll-reveal');if(el.getBoundingClientRect().top>innerHeight-30)el.classList.add('is-pending');el.style.setProperty('--reveal-delay',el.classList.contains('card')?`${i%3*70}ms`:'0ms');revealObserver.observe(el);});}
 const hero=document.querySelector('.cinema');if(hero){document.querySelectorAll('[data-scene]').forEach(b=>b.onclick=()=>{setScene(Number(b.dataset.scene));pauseSlides();});const toggle=hero.querySelector('.motion-toggle');toggle.onclick=()=>{paused=!paused;toggle.textContent=paused?'تشغيل الحركة':'إيقاف الحركة';toggle.setAttribute('aria-pressed',String(paused));restartSlides();};hero.addEventListener('mouseenter',()=>clearInterval(slideTimer));hero.addEventListener('mouseleave',restartSlides);hero.addEventListener('focusin',e=>{if(!e.target.closest('.motion-toggle'))pauseSlides();});hero.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setScene((currentSlide+(e.key==='ArrowLeft'?1:2))%3);pauseSlides();}});heroObserver=new IntersectionObserver(([entry])=>{heroVisible=entry.isIntersecting;restartSlides();},{threshold:.15});heroObserver.observe(hero);if(paused){toggle.textContent='الحركة مخفّضة';toggle.disabled=true;}}
 updateScroll();
}
const originalRender=render;
render=function(){originalRender();enhance();};
document.body.insertAdjacentHTML('afterbegin','<a class="skip-link" href="#content">انتقل إلى المحتوى</a>');
document.body.insertAdjacentHTML('beforeend','<button class="back-top" aria-label="العودة إلى أعلى الصفحة">إلى الأعلى</button>');
document.querySelector('.back-top').onclick=()=>window.scrollTo({top:0,behavior:reduceMotion.matches?'instant':'smooth'});
document.querySelector('.skip-link').onclick=e=>{e.preventDefault();const main=document.querySelector('main');main.tabIndex=-1;main.focus();main.scrollIntoView();};
const primaryNav = document.querySelector('.nav');
const mobileToggle = document.querySelector('.menu');
const desktopHover = matchMedia('(min-width: 851px) and (any-hover: hover)');
let closeDelay;

function showSubmenu(group) {
  clearTimeout(closeDelay);
  for (const item of primaryNav.querySelectorAll('.nav-group')) {
    const open = item === group;
    item.querySelector('.sub-toggle').setAttribute('aria-expanded', String(open));
    item.querySelector('.sub-panel').hidden = !open;
  }
}

function closeNavigation() {
  showSubmenu(null);
  primaryNav.classList.remove('open');
  mobileToggle.setAttribute('aria-expanded', 'false');
}

mobileToggle.onclick = () => {
  showSubmenu(null);
  const open = primaryNav.classList.toggle('open');
  mobileToggle.setAttribute('aria-expanded', String(open));
};

primaryNav.addEventListener('pointerover', event => {
  if (event.pointerType !== 'mouse' || !desktopHover.matches) return;
  const group = event.target.closest('.nav-group');
  if (group && !group.contains(event.relatedTarget)) showSubmenu(group);
});
primaryNav.addEventListener('pointerout', event => {
  if (event.pointerType !== 'mouse' || !desktopHover.matches) return;
  const group = event.target.closest('.nav-group');
  if (group && !group.contains(event.relatedTarget)) {
    closeDelay = setTimeout(() => showSubmenu(null), 170);
  }
});
primaryNav.addEventListener('click', event => {
  const button = event.target.closest('.sub-toggle');
  if (button) {
    showSubmenu(button.getAttribute('aria-expanded') === 'true' ? null : button.closest('.nav-group'));
    return;
  }
  const link = event.target.closest('a');
  if (link) {
    closeNavigation();
    if (link.hash === location.hash) reachDestination();
  }
});
primaryNav.addEventListener('focusout', event => {
  const group = event.target.closest('.nav-group');
  if (group && event.relatedTarget && !group.contains(event.relatedTarget)) showSubmenu(null);
});
primaryNav.addEventListener('keydown', event => {
  const group = event.target.closest('.nav-group');
  if (group && event.key === 'ArrowDown' && event.target.closest('.nav-trigger')) {
    event.preventDefault();
    showSubmenu(group);
    group.querySelector('.sub-panel a').focus();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return;
  const openButton = primaryNav.querySelector('.sub-toggle[aria-expanded="true"]');
  if (openButton) {
    showSubmenu(null);
    openButton.focus();
  } else if (primaryNav.classList.contains('open')) {
    closeNavigation();
    mobileToggle.focus();
  }
});
document.addEventListener('pointerdown', event => {
  if (!primaryNav.contains(event.target) && !mobileToggle.contains(event.target)) closeNavigation();
});
desktopHover.addEventListener('change', closeNavigation);
let scrollQueued=false;
function updateScroll(){scrollQueued=false;document.body.classList.toggle('scrolled',scrollY>40);document.querySelector('.back-top')?.classList.toggle('visible',scrollY>650);const hero=document.querySelector('.cinema');if(hero&&!reduceMotion.matches&&innerWidth>850){const rect=hero.getBoundingClientRect();if(rect.bottom>0&&rect.top<innerHeight)hero.style.setProperty('--drift',`${Math.max(-25,Math.min(45,-rect.top*.11))}px`);}}
window.addEventListener('resize',()=>{document.documentElement.style.setProperty('--screen-width',document.documentElement.clientWidth+'px');updateScroll();});
window.addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateScroll);}},{passive:true});
document.addEventListener('visibilitychange',restartSlides);
reduceMotion.addEventListener('change',()=>render());
enhance();

if(destination().section) reachDestination();
