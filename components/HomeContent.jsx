"use client";
import {useEffect} from "react";
import Hero from "./Hero";
import {SectionTitle} from "./UI";
import {useSiteLocale} from "./Locale";
import {localizedHref, localizedValue, text} from "../content/i18n";

export default function HomeContent({settings,programs,resources}) {
  const [locale]=useSiteLocale();
  useEffect(()=>{
    const timer=setTimeout(()=>{document.title=locale==="en"?"Mudrajat Development Foundation":"مؤسسة مُدرجات للتنمية";},100);
    return ()=>clearTimeout(timer);
  },[locale]);
  const videoSource=typeof settings.videoSource==="string" && !settings.videoSource.startsWith("REPLACE_") && (/^https?:\/\//i.test(settings.videoSource) || settings.videoSource.startsWith("/")) ? settings.videoSource : null;
  const gallery=(settings.gallery || []).filter(item=>item.image && item.imageAlt);
  const knowledge=resources.filter(item=>item.category!=="reports");

  return <>
    <Hero settings={settings} locale={locale} statement={locale==="en"?settings.organizationStatementEn:settings.organizationStatement}/>
    <section className="programs-section">
      <SectionTitle title={text("home.programs",locale)} href="/programs/" locale={locale}/>
      {programs.length ? <div className="cards">{programs.map(program=><a className="card" href={localizedHref("/programs/#"+encodeURIComponent(program.slug),locale)} key={program.slug}>
        <h3>{localizedValue(program,"title",locale)}</h3>{localizedValue(program,"summary",locale) && <p>{localizedValue(program,"summary",locale)}</p>}
      </a>)}</div> : <p className="empty-content">{text("home.contentEmpty",locale)}</p>}
    </section>
    <section className="home-code-conduct"><SectionTitle title={text("home.codeOfConduct",locale)} href="/code-of-conduct/" locale={locale}/></section>
    <section className="home-knowledge">
      <SectionTitle title={text("home.knowledge",locale)} href="/knowledge/" locale={locale}/>
      {knowledge.length > 0 && <div className="cards">{knowledge.map((item,index)=><a className="card" href={item.file || localizedHref("/knowledge/",locale)} key={item.slug || item.id || index}><h3>{localizedValue(item,"title",locale)}</h3>{localizedValue(item,"summary",locale) && <p>{localizedValue(item,"summary",locale)}</p>}</a>)}</div>}
    </section>
    <section className="video-section" aria-labelledby="video-heading">
      <h2 id="video-heading">{text("home.video",locale)}</h2>
      {videoSource ? <video className="home-video" src={videoSource} controls preload="metadata" aria-label={text("home.video",locale)}/> : <p className="empty-content">{text("home.videoEmpty",locale)}</p>}
    </section>
    <section className="home-reports"><SectionTitle title={text("home.reports",locale)} href="/reports/" locale={locale}/></section>
    <section className="gallery-section" aria-labelledby="gallery-heading">
      <h2 id="gallery-heading">{text("home.gallery",locale)}</h2>
      {gallery.length ? <div className="photo-gallery">{gallery.map((item,index)=><figure className="gallery-item" key={item.id || item.image || index}>
        <a href={item.image} aria-label={`${localizedValue(item,"imageAlt",locale)} — ${text("gallery.open",locale)}`}><img src={item.image} alt={localizedValue(item,"imageAlt",locale)} loading="lazy"/></a>
        {localizedValue(item,"caption",locale) && <figcaption>{localizedValue(item,"caption",locale)}</figcaption>}
      </figure>)}</div> : <p className="empty-content">{text("home.galleryEmpty",locale)}</p>}
    </section>
    <section className="home-contact-cards" aria-label={locale === "en" ? "Other pages" : "صفحات أخرى"}>
      <div className="portraits">{[["home.volunteer","join"],["home.partnerships","join"],["home.team","team"],["home.contact","contact"]].map(([key,path])=><a key={key} className="portrait-card" href={localizedHref("/"+path+"/",locale)}><h3>{text(key,locale)}</h3></a>)}</div>
    </section>
  </>;
}