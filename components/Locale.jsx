"use client";
import {useEffect, useState} from "react";

export function useSiteLocale() {
  const [locale,setLocale]=useState("ar");
  const [locationHref,setLocationHref]=useState("/");
  useEffect(()=>{
    const sync=()=>{
      const currentLocale=new URLSearchParams(window.location.search).get("lang")==="en"?"en":"ar";
      setLocale(currentLocale);
      setLocationHref(window.location.pathname+window.location.search+window.location.hash);
    };
    sync();
    window.addEventListener("popstate",sync);
    return ()=>window.removeEventListener("popstate",sync);
  },[]);
  return [locale,locationHref];
}

export function LocaleAttributes() {
  const [locale]=useSiteLocale();
  useEffect(()=>{
    document.documentElement.lang=locale;
    document.documentElement.dir=locale==="ar"?"rtl":"ltr";
  },[locale]);
  return null;
}