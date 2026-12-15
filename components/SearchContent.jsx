"use client";
import {useEffect, useState} from "react";
import {useSiteLocale} from "./Locale";
import {localizedHref, localizedValue, text} from "../content/i18n";

function searchText(item,locale) {
  return [localizedValue(item,"title",locale),localizedValue(item,"summary",locale),...(item.sections || []).flatMap(section=>[localizedValue(section,"title",locale),localizedValue(section,"body",locale)])].join(" ").toLocaleLowerCase(locale);
}

export default function SearchContent({records}) {
  const [locale,locationHref]=useSiteLocale();
  const [query,setQuery]=useState("");
  useEffect(()=>setQuery(new URLSearchParams(window.location.search).get("q") || ""),[locationHref]);
  useEffect(()=>{
    const timer=setTimeout(()=>{document.title=`${text("search.title",locale)} | ${locale==="en"?"Mudrajat":"مُدرجات"}`;},100);
    return ()=>clearTimeout(timer);
  },[locale]);
  const results=query.trim()?records.filter(({item})=>searchText(item,locale).includes(query.trim().toLocaleLowerCase(locale))):[];

  return <div className="search-page">
    <div className="page-head"><h1>{text("search.title",locale)}</h1></div>
    <form className="search-page-form" role="search" action={localizedHref("/search/",locale)} method="get">
      <label htmlFor="search-query">{text("search.label",locale)}</label>
      <div><input id="search-query" type="search" name="q" value={query} onChange={event=>setQuery(event.target.value)} placeholder={text("search.placeholder",locale)} required/>
        {locale==="en" && <input type="hidden" name="lang" value="en"/>}
        <button className="btn gold" type="submit">{text("search.submit",locale)}</button></div>
    </form>
    {!query ? <p>{text("search.prompt",locale)}</p> : results.length ? <div className="search-results">
      {results.map(({item,type,href},index)=><a className="search-result" href={localizedHref(href,locale)} key={item.id || item.slug || index}>
        <span>{text("search.resultType."+type,locale)}</span><h2>{localizedValue(item,"title",locale)}</h2>
        {localizedValue(item,"summary",locale) && <p>{localizedValue(item,"summary",locale)}</p>}
      </a>)}
    </div> : <p role="status">{text("search.empty",locale)}</p>}
  </div>;
}