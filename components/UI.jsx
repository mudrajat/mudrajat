import { sections, sectionUrl } from "../content/navigation";
import { localizedHref, localizedValue, text } from "../content/i18n";

export function SectionTitle({title,href,locale = "ar"}) {
  return <div className="section-top"><h2><a href={localizedHref(href,locale)}>{title}</a></h2></div>;
}
export function SectionLinks({page,locale = "ar"}) {
  return <nav className="section-links" aria-label={locale === "en" ? "Page sections" : "أقسام الصفحة"}>{(sections[page] || []).map(([key,label])=><a key={key} href={localizedHref(sectionUrl(page,key),locale)}>{text("section."+page+"."+key,locale) || label}</a>)}</nav>;
}
export function PageHead({page, settings, locale = "ar"}) {
  const title = localizedValue(page,"title",locale);
  const summary = localizedValue(page,"summary",locale);
  return <><div className="page-head"><div className="crumb"><a href={localizedHref("/",locale)}>{text("page.breadcrumb",locale)}</a> / {title}</div>
    <h1>{title}</h1>{summary && <p>{summary}</p>}</div>
    {page.image && <figure className="inner-cover"><img src={page.image} alt={localizedValue(page,"imageAlt",locale)}/></figure>}</>;
}
export function TextSection({item,locale = "ar"}) {
  const title = localizedValue(item,"title",locale);
  const body = localizedValue(item,"body",locale);
  return item && <section className="topic-section"><h2 id={item.key} tabIndex="-1">{title}</h2>{body && <p className="prose">{body}</p>}</section>;
}
export function Cards({items,kind,locale = "ar"}) {
  return <div className="cards mtiles">{items.map(item=><a className="card" key={item.slug} href={localizedHref("/"+kind+"/"+encodeURIComponent(item.slug)+"/",locale)}>
    {item.image && <img className="mphoto" src={item.image} alt={localizedValue(item,"imageAlt",locale)} loading="lazy"/>}
    <h3>{localizedValue(item,"title",locale)}</h3>{localizedValue(item,"summary",locale) && <p>{localizedValue(item,"summary",locale)}</p>}</a>)}</div>;
}
export function FileRow({item,locale = "ar"}) {
  const title = localizedValue(item,"title",locale);
  return <div className="list-row"><h3>{item.file?<a href={item.file}>{title}</a>:title}</h3></div>;
}
