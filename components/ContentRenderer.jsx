"use client";
import {useEffect} from "react";
import {sections} from "../content/navigation";
import {useSiteLocale} from "./Locale";
import {localizedHref, localizedValue, text} from "../content/i18n";
import {PageHead, SectionLinks, TextSection, Cards, FileRow} from "./UI";
import {ProjectList} from "./Interactions";

function PageSections({page,settings,collections,locale}) {
  const data=page.sections || [];
  switch(page.slug) {
    case "about": {
      const blocks=Object.fromEntries(data.map(section=>[section.key,section]));
      const reports=collections.resources.filter(item=>item.category==="reports");
      return <><SectionLinks page="about" locale={locale}/>{data.map(item=><TextSection item={item} locale={locale} key={item.key}/>)}
        {settings.values?.length > 0 && <section><h2>{localizedValue(blocks.values,"title",locale) || text("page.values",locale)}</h2><div className="cards">{settings.values.map(item=><div className="card" key={item.key}><h3>{localizedValue(item,"title",locale)}</h3><p>{localizedValue(item,"body",locale)}</p></div>)}</div></section>}
        {reports.length > 0 && <section><h2><a href={localizedHref("/reports/",locale)}>{text("section.about.reports",locale)}</a></h2><div className="report-list">{reports.map((item,index)=><FileRow item={item} locale={locale} key={item.id || index}/>)}</div></section>}</>;
    }
    case "programs":
      return collections.programs.length ? <section><div className="cards">{collections.programs.map(item=><article className="card" id={item.slug} key={item.slug}><h2>{localizedValue(item,"title",locale)}</h2>{localizedValue(item,"summary",locale) && <p>{localizedValue(item,"summary",locale)}</p>}</article>)}</div></section> : <p className="empty-content">{text("home.contentEmpty",locale)}</p>;
    case "projects":
      return <><SectionLinks page="projects" locale={locale}/><section><h2 id="list" tabIndex="-1">{text("section.projects.list",locale)}</h2><ProjectList items={collections.projects} locale={locale}/></section></>;
    case "knowledge":
    case "news": {
      const isNews=page.slug==="news";
      const items=isNews?collections.articles:collections.resources;
      return <><SectionLinks page={page.slug} locale={locale}/>{sections[page.slug].map(([key,title])=>{
        const group=items.filter(item=>item.category===key);
        return <section className="topic-section" key={key}><h2 id={key} tabIndex="-1">{text("section."+page.slug+"."+key,locale) || title}</h2>
          {!group.length?<p>{text("home.contentEmpty",locale)}</p>:isNews?<Cards items={group} kind="article" locale={locale}/>:group.map((item,index)=><FileRow key={item.id || index} item={item} locale={locale}/>)}</section>;
      })}</>;
    }
    case "reports":
      return collections.resources.filter(item=>item.category==="reports").length
        ? <section>{collections.resources.filter(item=>item.category==="reports").map((item,index)=><FileRow key={item.id || index} item={item} locale={locale}/>)}</section>
        : <p className="empty-content">{text("home.contentEmpty",locale)}</p>;
    case "team":
      return data.length ? <section><div className="cards">{data.map(item=><article className="card" key={item.key}><h2>{localizedValue(item,"title",locale)}</h2>{localizedValue(item,"body",locale) && <p>{localizedValue(item,"body",locale)}</p>}</article>)}</div></section> : <p className="empty-content">{text("home.contentEmpty",locale)}</p>;
    case "join":
    case "contact":
    case "code-of-conduct":
      return data.length ? <>{data.map(item=><TextSection key={item.key} item={item} locale={locale}/>)}</> : <p className="empty-content">{text("home.contentEmpty",locale)}</p>;
    case "faq":
      return data.length ? <section>{data.map(item=><details key={item.key}><summary>{localizedValue(item,"title",locale)}</summary><p>{localizedValue(item,"body",locale)}</p></details>)}</section> : <p className="empty-content">{text("home.contentEmpty",locale)}</p>;
    default:
      return data.map(item=><TextSection key={item.key} item={item} locale={locale}/>);
  }
}

export default function ContentRenderer({page,settings,collections,detailType}) {
  const [locale]=useSiteLocale();
  const detail=Boolean(detailType);
  useEffect(()=>{
    const timer=setTimeout(()=>{document.title=`${localizedValue(page,"title",locale)} | ${locale==="en"?"Mudrajat":"مُدرجات"}`;},100);
    return ()=>clearTimeout(timer);
  },[page,locale]);
  return <><PageHead page={detail?{...page,image:null}:page} locale={locale}/>
    {detail ? <section className="split"><div>{page.image && <img className="photo-art" src={page.image} alt={localizedValue(page,"imageAlt",locale)}/>}</div>
      <article><span className="eyebrow">{text(detailType==="project"?"page.detailProject":"page.detailArticle",locale)}</span>{(page.sections || []).map(item=><TextSection key={item.key} item={item} locale={locale}/>)}</article>
    </section> : <PageSections page={page} settings={settings} collections={collections} locale={locale}/>}
  </>;
}