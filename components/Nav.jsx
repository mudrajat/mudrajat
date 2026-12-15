"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { sections, sectionUrl } from "../content/navigation";
import { localizedHref, text } from "../content/i18n";
import {useSiteLocale} from "./Locale";

const navigationItems = ["home", "about", "programs", "projects", "knowledge", "news"];
const socials = ["instagram", "facebook", "youtube"];

function SocialIcon({name}) {
  if (name === "instagram") return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="18" cy="6" r="1" className="icon-fill"/></svg>;
  if (name === "facebook") return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h1.7V1.4C17 1.2 15.8 1 14.4 1 11 1 9 3 9 6.7V9H6v4h3v8z" className="icon-fill"/></svg>;
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path className="icon-fill" d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12 31 31 0 0 0 1 16.9a3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.7 15.5v-7l6 3.5z"/></svg>;
}

export function SocialLinks({links = {}, locale = "ar"}) {
  return <div className="social-links" role="group" aria-label={locale === "en" ? "Social media" : "وسائل التواصل الاجتماعي"}>
    {socials.map(name => {
      const url = links[name];
      const configured = typeof url === "string" && /^https?:\/\//i.test(url) && !/REPLACE|example\.com/i.test(url);
      const label = name === "youtube" ? "YouTube" : name[0].toUpperCase() + name.slice(1);
      return configured
        ? <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={label}><SocialIcon name={name}/></a>
        : <span key={name} className="social-unconfigured" role="img" aria-label={`${label} — ${text("social.missing", locale)}`} title={text("social.missing", locale)}><SocialIcon name={name}/></span>;
    })}
  </div>;
}

export function SkipLink() {
  const [locale] = useSiteLocale();
  return <a className="skip-link" href="#content">{text("page.skip",locale)}</a>;
}

export function Navigation({ settings }) {
  const root = useRef(null);
  const menuButton = useRef(null);
  const searchButton = useRef(null);
  const searchInput = useRef(null);
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [locale, locationHref] = useSiteLocale();
  const path = usePathname().split("/").filter(Boolean);
  const page = path[0] || "home";
  const current = ({"code-of-conduct": "about", project: "projects", article: "news", reports: "about"})[page] || page;
  const close = () => {setMobile(false);setGroup(null);};

  useEffect(() => {
    if (searchOpen) searchInput.current?.focus();
  }, [searchOpen]);

  function keyboard(event) {
    if (event.key !== "Escape") return;
    if (searchOpen) {
      setSearchOpen(false);
      searchButton.current?.focus();
      return;
    }
    if (group) root.current.querySelector("#toggle-" + group)?.focus();
    else menuButton.current?.focus();
    if (group) setGroup(null); else close();
  }

  return <header ref={root} onKeyDown={keyboard}><div className="wrap head">
    <a className="brand" href={localizedHref("/", locale)} aria-label={text("nav.home", locale)}>
      {settings.logo && <img className="brand-logo" src={settings.logo} alt={text("logo.alt", locale)}/>}
    </a>
    <nav id="primary" className={"nav"+(mobile?" open":"")} aria-label={text("menu.label", locale)} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setGroup(null);}}>
      {navigationItems.map(key=>{
        const items = sections[key] || [];
        return <div className="nav-group" key={key}
          onPointerEnter={e=>{if(items.length && e.pointerType === "mouse" && matchMedia("(min-width:851px)").matches)setGroup(key);}}
          onPointerLeave={e=>{if(items.length && e.pointerType === "mouse" && matchMedia("(min-width:851px)").matches)setGroup(null);}}
          onKeyDown={e=>{if(items.length && e.key === "ArrowDown"){e.preventDefault();setGroup(key);requestAnimationFrame(()=>document.querySelector("#submenu-"+key+" a")?.focus());}}}>
          <div className="nav-trigger"><a href={localizedHref(key==="home"?"/":"/"+key+"/", locale)} onClick={close} className={current===key?"current":""} aria-current={current===key?"page":undefined}>{text("nav."+key, locale)}</a>
            {items.length > 0 && <button className="sub-toggle" id={"toggle-"+key} aria-expanded={group===key} aria-controls={"submenu-"+key} aria-label={`${text("subnav.label",locale)} ${text("nav."+key,locale)}`} onClick={()=>setGroup(group===key?null:key)}/>}</div>
          {items.length > 0 && <div className="sub-panel" id={"submenu-"+key} hidden={group!==key}>{items.map(([id,title])=><a key={id} href={localizedHref(sectionUrl(key,id),locale)} onClick={close}>{text("section."+key+"."+id,locale) || title}</a>)}</div>}
        </div>;
      })}
    </nav>
    <div className="header-tools">
      <SocialLinks links={settings.socialLinks} locale={locale}/>
      <button ref={searchButton} className="icon-button search-toggle" aria-label={text(searchOpen?"search.close":"search.open",locale)} aria-expanded={searchOpen} aria-controls="site-search" onClick={()=>{setMobile(false);setGroup(null);setSearchOpen(!searchOpen);}}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.5"/><path d="m16 16 5 5"/></svg>
      </button>
      <a className="language-toggle" href={localizedHref(locationHref,locale === "ar" ? "en" : "ar")} lang={locale === "ar" ? "en" : "ar"} hrefLang={locale === "ar" ? "en" : "ar"}>{text("language.switch",locale)}</a>
      <button ref={menuButton} className="menu" aria-label={text(mobile?"menu.close":"menu.open",locale)} aria-expanded={mobile} aria-controls="primary" onClick={()=>{setMobile(!mobile);setGroup(null);setSearchOpen(false);}}>{mobile?"×":"☰"}</button>
    </div>
    <form id="site-search" className="site-search" role="search" action={localizedHref("/search/",locale)} method="get" hidden={!searchOpen}>
      <label className="visually-hidden" htmlFor="site-search-input">{text("search.label",locale)}</label>
      <input ref={searchInput} id="site-search-input" name="q" type="search" placeholder={text("search.placeholder",locale)} required/>
      {locale === "en" && <input type="hidden" name="lang" value="en"/>}
      <button type="submit" className="btn gold">{text("search.submit",locale)}</button>
    </form>
  </div></header>;
}

export function SiteFooter({settings}) {
  const [locale] = useSiteLocale();
  const links = ["about", "code-of-conduct", "programs", "projects", "knowledge", "reports", "team", "join", "contact", "faq", "privacy"];
  return <footer><div className="wrap">
    <div className="footer-main"><a className="footer-brand" href={localizedHref("/",locale)}><img src={settings.logo} alt={text("logo.alt",locale)}/></a><SocialLinks links={settings.socialLinks} locale={locale}/></div>
    <nav className="links" aria-label={locale === "en" ? "Footer navigation" : "روابط التذييل"}>{links.map(key=><a key={key} href={localizedHref("/"+key+"/",locale)}>{text("nav."+key,locale)}</a>)}</nav>
    <div className="foot-bottom"><span>© {new Date().getFullYear()} {text("footer.copyright",locale)}</span></div>
  </div></footer>;
}
