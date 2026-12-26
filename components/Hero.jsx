"use client";
import { useState, useEffect, useRef } from "react";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";
import { safeSrc } from "../lib/utils";

export default function Hero({ settings }) {
  const { locale, dir, t } = useLocale();
  const slides = settings.slides || [];
  const statement = pick(settings, "heroStatement", locale);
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
    const observer =
      hero.current &&
      typeof IntersectionObserver !== "undefined" &&
      new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (observer) observer.observe(hero.current);
    return () => {
      preference.removeEventListener("change", sync);
      if (observer) observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (hover || !visible || reduced || slides.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [hover, visible, reduced, slides.length]);

  if (!slides.length) return null;

  function onKeyDown(e) {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      const nextStep =
        (dir === "rtl" ? e.key === "ArrowLeft" : e.key === "ArrowRight") ? 1 : slides.length - 1;
      setIndex((i) => (i + nextStep) % slides.length);
    }
  }

  return (
    <section
      ref={hero}
      className="cinema"
      aria-label={t.heroAriaLabel}
      aria-roledescription={t.heroRoleDesc}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onKeyDown={onKeyDown}
    >
      {slides.map((s, i) => {
        const Heading = i === 0 ? "h1" : "h2";
        const title = pick(s, "title", locale);
        const accent = pick(s, "accent", locale);
        const alt = pick(s, "alt", locale);
        const slideImg = safeSrc(s.image);
        return (
          <div
            key={i}
            className={"cinema-scene" + (i === index ? " is-active" : "")}
            aria-hidden={i !== index}
            inert={i !== index}
          >
            {slideImg && (
              <img
                className="cinema-visual"
                src={slideImg}
                alt={alt}
                fetchPriority={i === 0 ? "high" : "auto"}
                width="1672"
                height="941"
              />
            )}
            <div className="cinema-copy">
              <div>
                <Heading>
                  {title}
                  {accent && (
                    <>
                      <br />
                      <em>{accent}</em>
                    </>
                  )}
                </Heading>
                <p className="hero-statement">{statement}</p>
              </div>
            </div>
          </div>
        );
      })}

      {slides.length > 1 && (
        <div className="cinema-bottom">
          <div className="scene-tabs" role="group" aria-label={t.slideSelectLabel}>
            {slides.map((s, i) => (
              <button
                type="button"
                key={i}
                className="scene-tab"
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {pick(s, "label", locale)}
                <small>{pick(s, "small", locale)}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
