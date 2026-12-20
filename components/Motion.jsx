"use client";
import { useEffect, useState } from "react";
import { useLocale } from "./Locale";

const LEGACY_SLUGS = new Set([
  "home",
  "about",
  "code-of-conduct",
  "programs",
  "projects",
  "knowledge",
  "project",
  "news",
  "article",
  "reports",
  "videos",
  "gallery",
  "team",
  "join",
  "contact",
  "faq",
  "privacy",
  "search",
]);

export function Motion() {
  const { t } = useLocale();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const [old, section] = location.hash.slice(1).split("/");
    if (location.pathname === "/" && LEGACY_SLUGS.has(old)) {
      const base = old === "home" ? "/" : "/" + old + "/";
      location.replace(
        base +
          (section
            ? old === "article"
              ? encodeURIComponent(section) + "/"
              : "#" + encodeURIComponent(section)
            : "")
      );
      return;
    }

    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const hero = document.querySelector(".cinema");
    let frame = 0;

    function scroll() {
      frame = 0;
      setShow(scrollY > 650);
      document.body.classList.toggle("scrolled", scrollY > 40);
      if (hero && !reduced.matches && innerWidth > 850) {
        hero.style.setProperty(
          "--drift",
          Math.max(-25, Math.min(45, -hero.getBoundingClientRect().top * 0.11)) + "px"
        );
      }
    }

    function queue() {
      if (!frame) frame = requestAnimationFrame(scroll);
    }

    function resize() {
      document.documentElement.style.setProperty(
        "--screen-width",
        document.documentElement.clientWidth + "px"
      );
      queue();
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", queue, { passive: true });

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              for (const { isIntersecting, target } of entries) {
                if (isIntersecting) {
                  target.classList.remove("is-pending");
                  observer.unobserve(target);
                }
              }
            },
            { threshold: 0.06 }
          );

    if (observer && !reduced.matches) {
      document
        .querySelectorAll(
          "main .section-top,main .program-row,main .card,main .overlap,main .home-intro,main .list-row,main .inner-cover,main form,main .portrait-card,main .video-card,main .gallery-tile"
        )
        .forEach((el) => {
          if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add("scroll-reveal", "is-pending");
            observer.observe(el);
          }
        });
    }

    return () => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
      observer?.disconnect();
    };
  }, []);

  return (
    <button
      type="button"
      className={"back-top" + (show ? " visible" : "")}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        })
      }
    >
      {t.backToTop}
    </button>
  );
}
