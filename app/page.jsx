import {notFound} from "next/navigation";
import {getSettings,getCollection,getPage} from "../lib/content";
import Hero from "../components/Hero";
import {SectionTitle, Cards} from "../components/UI";

export const revalidate = 60;
export default async function Home() {
  const [page,settings,programs,projects,resources]=await Promise.all([getPage("home"),getSettings(),getCollection("programs"),getCollection("projects"),getCollection("resources")]);
  if(!page)notFound();
  const s=Object.fromEntries(page.sections.map(item=>[item.key,item]));
  const featured=projects[0];
  return <>
    <div className="merged-home"><Hero settings={{slides:settings.slides,caption:settings.caption,organization:settings.organization}}/>
    {s.intro && <div className="home-intro"><div><span className="eyebrow">خطوة تُبنى عليها خطوات</span><h2>{s.intro.title}</h2></div><p>{s.intro.body}</p></div>}</div>
    <div className="alternate-home"><div className="hero"><div className="copy"><span className="eyebrow">من المجتمع، ومع المجتمع</span><h1 className="dark-title">نفتح آفاقًا.<br/>ونبني <em>أثرًا يبقى.</em></h1><h1 className="editorial-title">التنمية تبدأ<br/>بإنسان.<br/><em>وتكبر بالمشاركة.</em></h1><p>{s.intro?.body}</p><div className="actions"><a className="btn gold" href="/programs/">اكتشف برامجنا</a><a className="btn line" href="/about/">تعرّف علينا</a></div></div>{settings.slides[1]?.image && <img className="photo-art" src={settings.slides[1].image} alt={settings.slides[1].alt}/>}</div>
    <div className="rail">{["بناء القدرات","تمكين الإنسان","مشاركة المجتمع","الشفافية والمسؤولية"].map((t,i)=><span key={t}><small>{String(i+1).padStart(2,"0")}</small>{t}</span>)}</div>
    <section><SectionTitle title="فرص تنمو مع المجتمع." href="/programs/" label="جميع البرامج"/><div className="cards">{programs.map((p,i)=><a href={"/programs/#"+p.slug} className="card" key={p.slug}><span className="num">{String(i+1).padStart(2,"0")} / مجال مقترح</span><h3>{p.title}</h3><p>{p.summary}</p></a>)}</div></section>
    <section className="split"><div><span className="eyebrow">عن مدرجات</span><h2>كل خطوة تبدأ بالإنسان.</h2></div><div><p>{s.intro?.body}</p><a className="btn line" href="/about/">رسالتنا وقيمنا</a></div></section>
    <section><SectionTitle title="من الفكرة إلى العمل" href="/projects/" label="المشاريع"/><Cards items={projects.slice(0,3)} kind="project"/></section></div>
    <div className="merged-home">
    <section className="programs-section"><SectionTitle title={s.programs?.title || "برامجنا"} href="/programs/" label="جميع البرامج"/><p className="programs-intro">{s.programs?.body}</p>
    <div className="program-rows">{programs.map((p,i)=><article className="program-row" key={p.slug}>{p.image && <img className="mphoto" src={p.image} alt={p.imageAlt || ""} loading="lazy"/>}
    <div className="program-row-content"><span className="tag">{String(i+1).padStart(2,"0")} / مجال العمل</span><h3>{p.title}</h3><p>{p.summary}</p><a className="program-link" href={"/programs/#"+p.slug}>تعرّف على المجال</a></div></article>)}</div></section>
    <section className="m-dark"><SectionTitle title={s.values?.title || "قيم تقود العمل"} href="/about/#values" label="عن المؤسسة"/><div className="cards">{settings.values.map(v=><a className="card" href="/about/#values" key={v.key}><h3>{v.title}</h3><p>{v.body}</p></a>)}</div></section>
    <section><SectionTitle title={s.projects?.title || "مشاريع ومبادرات"} href="/projects/" label="جميع المشاريع"/>
    {featured && <a className="overlap" href={"/project/"+featured.slug+"/"}>{featured.image && <img className="mphoto" src={featured.image} alt={featured.imageAlt || ""} loading="lazy"/>}<div className="overcopy"><span className="eyebrow">{featured.category}</span><h3>{s.featured?.title || featured.title}</h3><p>{s.featured?.body || featured.summary}</p><span>استكشف المشروع</span></div></a>}
    <Cards items={projects.slice(0,3)} kind="project"/></section>
    {s.community && <section className="media-panel"><SectionTitle title="من المجتمع" href="/news/" label="الأخبار والقصص"/><div className="split"><div>{settings.slides[1]?.image && <img className="mphoto" src={settings.slides[1].image} alt={settings.slides[1].alt} loading="lazy"/>}</div>
    <div><span className="eyebrow">مساحة للقصص والتجارب</span><h3>{s.community.title}</h3><p>{s.community.body}</p><a className="btn line" href="/news/">استكشف الأخبار</a></div></div></section>}
    <section><SectionTitle title={s.reports?.title || "التقارير والشفافية"} href="/reports/" label="جميع التقارير"/><div className="cards">{resources.filter(r=>r.category==="reports").slice(0,3).map((r,i)=><a key={i} href={r.file || "/reports/"} className="card"><span className="num">وثائق المؤسسة</span><h3>{r.title}</h3><p>{r.file?"اطّلع على الوثيقة":"تُضاف النسخة المعتمدة عند توفرها."}</p></a>)}</div></section>
    <section><SectionTitle title={s.join?.title || "معًا، نفتح آفاقًا"} href="/join/" label="طرق المشاركة"/><div className="portraits">{[["التطوع","join"],["الشراكات","join"],["فريق المؤسسة","team"],["تواصل معنا","contact"]].map(([t,p])=><a key={t} className="portrait-card" href={"/"+p+"/"}><h3>{t}</h3><span className="tag">اعرف المزيد</span></a>)}</div></section>
    </div>{settings.imageNote && <p className="refnote">{settings.imageNote}</p>}
  </>;
}
