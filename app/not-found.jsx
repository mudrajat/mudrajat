"use client";
import {useEffect, useState} from "react";
import {localizedHref, text} from "../content/i18n";

export default function Missing(){
  const [locale,setLocale]=useState("ar");
  useEffect(()=>{
    const currentLocale=new URLSearchParams(location.search).get("lang")==="en"?"en":"ar";
    setLocale(currentLocale);
    const timer=setTimeout(()=>{document.title=`${text("page.missing",currentLocale)} | ${currentLocale==="en"?"Mudrajat":"مُدرجات"}`;},100);
    return ()=>clearTimeout(timer);
  },[]);
  return <div className="empty" lang={locale} dir={locale==="ar"?"rtl":"ltr"}><span className="eyebrow">404</span><h1>{text("page.missingMessage",locale)}</h1><p>{text("page.missingHelp",locale)}</p><a href={localizedHref("/",locale)} className="btn gold">{text("page.backHome",locale)}</a></div>;
}
