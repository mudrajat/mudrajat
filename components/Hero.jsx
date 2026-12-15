"use client";
import { useState, useEffect, useRef } from "react";
export default function Hero({settings}) {
  const {slides,caption,organization} = settings;
  const [index,setIndex] = useState(0);
  const [paused,setPaused] = useState(false);
  const [hover,setHover] = useState(false);
  const [visible,setVisible] = useState(true);
  const [reduced,setReduced] = useState(false);
  const hero = useRef(null);
  useEffect(()=>{
    const preference=matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(preference.matches);
    sync(); preference.addEventListener("change",sync);
    const observer = hero.current && typeof IntersectionObserver !== "undefined" && new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));
    if(observer)observer.observe(hero.current);
    return ()=>{preference.removeEventListener("change",sync);if(observer)observer.disconnect();};
  },[]);
  useEffect(()=>{
    if(paused || hover || !visible || reduced || slides.length<2) return;
    const timer=setInterval(()=>{if(!document.hidden)setIndex(i=>(i+1)%slides.length);},8500);
    return ()=>clearInterval(timer);
  },[paused,hover,visible,reduced,slides.length]);
  function select(i){setIndex(i);setPaused(true);}
  if(!slides.length)return null;
  return <section ref={hero} className="cinema" aria-label="مدرجات والتنمية" aria-roledescription="عرض شرائح"
    onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)} onFocusCapture={e=>{if(!e.target.closest(".motion-toggle"))setPaused(true);}}
    onKeyDown={e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();select((index+(e.key==="ArrowLeft"?1:slides.length-1))%slides.length);}}}>
    {slides.map((s,i)=>{const Heading=i?"h2":"h1";return <div key={i} className={"cinema-scene"+(i===index?" is-active":"")} aria-hidden={i!==index} inert={i!==index}>
      {s.image && <img className="cinema-visual" src={s.image} alt={s.alt || ""} fetchPriority={i===0?"high":"auto"} width="1672" height="941"/>}
      <div className="cinema-copy"><div><span className="eyebrow">{organization}</span><Heading>{s.title}<br/><em>{s.accent}</em></Heading><p>{s.copy}</p>
      <div className="actions">{s.link?.startsWith("/") && !s.link.startsWith("//") && <a className="btn gold" href={s.link}>{s.button}</a>}<a className="btn line" href="/join/">شارك معنا</a></div></div></div></div>;})}
    {caption && <span className="image-disclosure">{caption}</span>}
    {slides.length>1 && <div className="cinema-bottom"><div className="scene-tabs" role="group" aria-label="اختيار المشهد">{slides.map((s,i)=><button key={i} className="scene-tab" aria-pressed={i===index} onClick={()=>select(i)}>{s.label}<small>{s.small}</small></button>)}</div>
    <button className="motion-toggle" aria-pressed={paused || reduced} disabled={reduced} onClick={()=>setPaused(!paused)}>{reduced?"الحركة مخفّضة":paused?"تشغيل الحركة":"إيقاف الحركة"}</button></div>}
  </section>;
}
