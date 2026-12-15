"use client";
import {useState} from "react";
import { Cards } from "./UI";
import { localizedValue, text } from "../content/i18n";
export function ProjectList({items,locale = "ar"}) {
  const [filter,setFilter]=useState("");
  if (!items.length) return <p>{text("home.contentEmpty",locale)}</p>;
  const choices=[...new Set(items.map(p=>localizedValue(p,"category",locale)).filter(Boolean))];
  const visible=filter?items.filter(p=>localizedValue(p,"category",locale)===filter):items;
  return <><div className="filters">{["",...choices].map(name=><button key={name} aria-pressed={filter===name} className={filter===name?"on":""} onClick={()=>setFilter(name)}>{name || (locale === "en" ? "All" : "الكل")}</button>)}</div>
    {visible.length?<Cards items={visible} kind="project" locale={locale}/>:<p>{text("home.contentEmpty",locale)}</p>}</>;
}
