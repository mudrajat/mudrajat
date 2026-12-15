"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { pageNames, sections, sectionUrl } from "../content/navigation";

export function Navigation({ settings }) {
  const root = useRef(null);
  const menuButton = useRef(null);
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState(null);
  const path = usePathname().split("/").filter(Boolean);
  const page = path[0] || "home";
  const current = ({programs:"projects",project:"projects",article:"news",reports:"knowledge"})[page] || page;
  function close() {setMobile(false);setGroup(null);}
  useEffect(() => {
    function outside(event) { if (!root.current?.contains(event.target)) close(); }
    document.addEventListener("pointerdown",outside);
    return () => document.removeEventListener("pointerdown",outside);
  }, []);
  function keyboard(event) {
    if (event.key === "Escape") {
      if (group) root.current.querySelector('#toggle-' + group)?.focus();
      else menuButton.current?.focus();
      if (group) setGroup(null); else close();
    }
  }
  return <>
    {settings.notice && <div className="note">{settings.notice}</div>}
    <header ref={root} onKeyDown={keyboard}><div className="wrap head">
      <a className="brand" href="/"><div className="logo">{settings.logo && <img src={settings.logo} alt="شعار مدرجات"/>}</div><div><b>{settings.brand}</b><small>{settings.organization}</small></div></a>
      <nav id="primary" className={"nav"+(mobile?" open":"")} aria-label="القائمة الرئيسية" onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setGroup(null);}}>
      {Object.entries(sections).map(([key,items])=><div className="nav-group" key={key}
        onPointerEnter={e=>{if(e.pointerType==="mouse" && matchMedia("(min-width:851px)").matches)setGroup(key);}}
        onPointerLeave={e=>{if(e.pointerType==="mouse" && matchMedia("(min-width:851px)").matches)setGroup(null);}}
        onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();setGroup(key);requestAnimationFrame(()=>document.querySelector("#submenu-"+key+" a")?.focus());}}}>
        <div className="nav-trigger"><a href={"/"+key+"/"} onClick={close} className={current===key?"current":""} aria-current={current===key?"location":undefined}>{pageNames[key]}</a>
          <button className="sub-toggle" id={"toggle-"+key} aria-expanded={group===key} aria-controls={"submenu-"+key} aria-label={"أقسام "+pageNames[key]} onClick={()=>setGroup(group===key?null:key)}/></div>
        <div className="sub-panel" id={"submenu-"+key} hidden={group!==key}>{items.map(([id,title])=><a key={id} href={sectionUrl(key,id)} onClick={close}>{title}</a>)}</div>
      </div>)}</nav><a className="btn gold" href="/join/">شارك معنا</a>
      <button ref={menuButton} className="menu" aria-label={mobile?"إغلاق القائمة":"فتح القائمة"} aria-expanded={mobile} aria-controls="primary" onClick={()=>{setMobile(!mobile);setGroup(null);}}>☰</button>
    </div></header>
  </>;
}
