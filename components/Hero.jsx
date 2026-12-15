"use client";
import { useEffect, useRef, useState } from "react";

export default function Hero({settings, locale = "ar", statement: suppliedStatement}) {
  const slides = (settings.slides || []).filter(slide => slide.image);
  const [index, setIndex] = useState(0);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const hero = useRef(null);

  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    const observer = hero.current && typeof IntersectionObserver !== "undefined" && new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (observer) observer.observe(hero.current);
    return () => {preference.removeEventListener("change",sync);observer?.disconnect();};
  }, []);

  useEffect(() => {
    if (hover || !visible || reduced || slides.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % slides.length);
    }, 8500);
    return () => clearInterval(timer);
  }, [hover, visible, reduced, slides.length]);

  const statement = suppliedStatement || (locale === "en"
    ? "At Mudrajat Development Foundation, we come together around community needs and open doors to learning, work, and participation in building a better future."
    : "مؤسسة مُدرجات للتنمية، نلتقي حول احتياجات المجتمع، ونفتح أبوابًا للتعلّم والعمل والمشاركة في بناء مستقبل أفضل.");

  return <section ref={hero} className="cinema" aria-label={locale === "en" ? "Mudrajat Development Foundation" : "مؤسسة مُدرجات للتنمية"} aria-roledescription={locale === "en" ? "carousel" : "عرض شرائح"} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
    <div className="cinema-scenes" aria-hidden="true">{slides.map((slide,i)=><div key={slide.id || slide.image+"-"+i} className={"cinema-scene"+(i===index?" is-active":"")}><img className="cinema-visual" src={slide.image} alt="" fetchPriority={i===0?"high":"auto"} width="1672" height="941"/></div>)}</div>
    <div className="cinema-copy"><div><h1>{statement}</h1></div></div>
  </section>;
}
