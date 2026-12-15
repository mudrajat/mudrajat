import {notFound} from "next/navigation";
import {getCollection,getSettings,getPage} from "../../lib/content";
import {sections} from "../../content/navigation";
import {PageHead, SectionLinks, TextSection, Cards, FileRow} from "../../components/UI";
import {ProjectList, PreviewForm} from "../../components/Interactions";
import Missing from "../not-found";

export const revalidate = 60;
const detailTypes = {project:"projects", article:"articles"};

export async function generateStaticParams(){
  const [pages,projects,articles] = await Promise.all(["pages","projects","articles"].map(name=>getCollection(name)));
  return [
    ...pages.filter(p=>p.slug!=="home").map(p=>({path:[p.slug]})),
    ...Object.entries({project:projects,article:articles}).flatMap(([type,records])=>
      records.length?[{path:[type]},...records.map(r=>({path:[type,r.slug]}))]:[]),
    {path:["missing"]},
  ];
}
async function recordFor(path){
  const [type,slug]=path;
  if(Object.hasOwn(detailTypes,type) && path.length<=2){
    const list=await getCollection(detailTypes[type]);
    return slug?list.find(item=>item.slug===slug):list[0];
  }
  if(path.length===1 && type!=="home") return getPage(type);
}
export async function generateMetadata({params}){
  const record=await recordFor((await params).path);
  return {title:record?.title || "صفحة غير موجودة",description:record?.summary};
}

async function Sections({page,settings}){
  const data=page.sections;
  switch(page.slug){
    case "about": {
      const blocks=Object.fromEntries(data.map(s=>[s.key,s]));
      return <><SectionLinks page="about"/><TextSection item={blocks.intro}/>
        <section className="split"><div>{["vision","mission"].map(key=><TextSection item={blocks[key]} key={key}/>)}</div>
        {settings.slides[0]?.image && <img className="photo-art" src={settings.slides[0].image} alt={settings.slides[0].alt}/>}</section>
        <section><h2 id="values" tabIndex="-1">{blocks.values?.title || "قيمنا"}</h2><div className="cards">{settings.values.map(item=><div className="card" key={item.key}><h3>{item.title}</h3><p>{item.body}</p></div>)}</div></section>
        <TextSection item={blocks.method}/></>;
    }
    case "programs": {
      const programs=await getCollection("programs");
      return <><section><div className="cards">{programs.map(p=><a className="card" id={p.slug} key={p.slug} href="/projects/"><h3>{p.title}</h3><p>{p.summary}</p></a>)}</div></section>
      <section className="split"><h2>كيف نعمل؟</h2><div>{data.map((p,i)=><div className="list-row" key={p.key}><span>{String(i+1).padStart(2,"0")}</span><h3>{p.title}</h3></div>)}</div></section></>;
    }
    case "projects": return <><SectionLinks page="projects"/><section><h2 id="list" tabIndex="-1">المشاريع</h2><ProjectList items={await getCollection("projects")}/></section></>;
    case "knowledge":
    case "news": {
      const news=page.slug==="news";
      const items=await getCollection(news?"articles":"resources");
      return <><SectionLinks page={page.slug}/>{sections[page.slug].map(([key,title])=>{
        const group=items.filter(item=>item.category===key);
        return <section className="topic-section" key={key}><h2 id={key} tabIndex="-1">{title}</h2>
        {key==="reports"?<a className="program-link" href="/reports/">استعرض التقارير والوثائق</a>:!group.length?<p>ستظهر هنا {title} عند نشرها.</p>:news?<Cards items={group} kind="article"/>:group.map((item,i)=><FileRow key={i} item={item}/>)}</section>;
      })}</>;
    }
    case "reports": {
      const reports=(await getCollection("resources")).filter(r=>r.category==="reports");
      return <section>{reports.length?reports.map((r,i)=><FileRow key={i} item={r}/>):<p>ستظهر هنا التقارير عند نشرها.</p>}</section>;
    }
    case "team": return <><section><h2>فريق المؤسسة</h2><div className="cards">{data.filter(s=>s.key!=="partners").map(s=><div className="card" key={s.key}><span className="eyebrow">{s.title}</span><h3>{s.body}</h3></div>)}</div></section><TextSection item={data.find(s=>s.key==="partners")}/></>;
    case "join":
    case "contact": return <section className="split"><div>{data.map(s=><TextSection key={s.key} item={s}/>)}
      <details><summary>الشراكات</summary><p>يمكن تقديم فكرة تعاون من خلال النموذج عند تشغيل خدمة الإرسال.</p></details>
      <details><summary>التطوع</summary><p>تُعرض فرص التطوع وشروطها بعد اعتمادها.</p></details><p className="notice">هذه معاينة للواجهة. خدمة استقبال الرسائل غير متصلة.</p></div>
      <PreviewForm join={page.slug==="join"}/></section>;
    case "faq": return <section>{data.map(item=><details key={item.key}><summary>{item.title}</summary><p>{item.body}</p></details>)}</section>;
    default: return data.map(item=><TextSection key={item.key} item={item}/>);
  }
}
export default async function ContentPage({params}){
  const {path}=await params;
  if(path.length===1 && path[0]==="missing") return <Missing/>;
  const [page,settings]=await Promise.all([recordFor(path),getSettings()]);
  if(!page)notFound();
  const detail=Object.hasOwn(detailTypes,path[0]);
  return <><PageHead page={detail?{...page,image:null}:page} settings={settings}/>
    {detail?<section className="split"><div>{page.image && <img className="photo-art" src={page.image} alt={page.imageAlt || ""}/>}</div>
    <article><span className="eyebrow">{path[0]==="project"?"عن المشروع":"المركز الإعلامي"}</span>
      {page.sections.map(item=><TextSection key={item.key} item={item}/>)}<a className="btn line" href={path[0]==="project"?"/projects/":"/news/"}>استكشف المزيد</a>
    </article></section>:<Sections page={page} settings={settings}/>}
    {settings.imageNote && <p className="refnote">{settings.imageNote}</p>}</>;
}
