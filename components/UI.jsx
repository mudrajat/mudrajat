import { sections, sectionUrl } from "../content/navigation";

export function SectionTitle({title,href,label}) {
  return <div className="section-top"><h2>{title}</h2><a href={href}>{label}</a></div>;
}
export function SectionLinks({page}) {
  return <nav className="section-links" aria-label="أقسام الصفحة">{sections[page].map(([key,label])=><a key={key} href={sectionUrl(page,key)}>{label}</a>)}</nav>;
}
export function PageHead({page, settings}) {
  return <><div className="page-head"><div className="crumb"><a href="/">الرئيسية</a> / {page.title}</div>
    <span className="eyebrow">{settings.organization}</span><h1>{page.title}</h1><p>{page.summary}</p></div>
    {page.image && <figure className="inner-cover"><img src={page.image} alt={page.imageAlt || ""}/>{settings.caption && <figcaption>{settings.caption}</figcaption>}</figure>}</>;
}
export function TextSection({item}) {
  return item && <section className="topic-section"><h2 id={item.key} tabIndex="-1">{item.title}</h2><p className="prose">{item.body}</p></section>;
}
export function Cards({items,kind}) {
  return <div className="cards mtiles">{items.map(item=><a className="card" key={item.slug} href={"/"+kind+"/"+encodeURIComponent(item.slug)+"/"}>
    {item.image && <img className="mphoto" src={item.image} alt={item.imageAlt || ""} loading="lazy"/>}
    <h3>{item.title}</h3><p>{item.summary}</p></a>)}</div>;
}
export function FileRow({item}) {
  return <div className="list-row"><h3>{item.title}</h3>{item.file?<a className="program-link" href={item.file}>فتح الملف</a>:<span className="tag">يُضاف الملف عند توفره</span>}</div>;
}
