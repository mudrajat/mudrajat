"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLocale } from "./Locale";
import { BrandLogo } from "./BrandLogo";
import { SearchIconSvg, SocialLinks } from "./SocialIcons";
import { pick } from "../content/i18n";
import { firstSegment, isExternal, safeHref } from "../lib/utils";

export function Navigation({ settings, menu = [], searchIndex = [] }) {
  const { locale, toggleLocale, t } = useLocale();
  const root = useRef(null);
  const menuButton = useRef(null);
  const searchInput = useRef(null);
  const [mobile, setMobile] = useState(false);
  const [group, setGroup] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const pathname = usePathname() || "/";
  const path = pathname.split("/").filter(Boolean);
  const page = path[0] || "home";
  const current =
    {
      project: "knowledge",
      projects: "knowledge",
      article: "reports",
      news: "reports",
      "code-of-conduct": "about",
    }[page] || page;

  const visibleMenu = useMemo(() => (menu || []).filter((item) => !item.hidden), [menu]);

  function closeAll() {
    setMobile(false);
    setGroup(null);
    setSearchOpen(false);
  }

  useEffect(() => {
    function outside(event) {
      if (!root.current?.contains(event.target)) {
        setMobile(false);
        setGroup(null);
      }
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInput.current?.focus());
    }
  }, [searchOpen]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape" && searchOpen) {
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  function keyboard(event) {
    if (event.key === "Escape") {
      if (group !== null) {
        root.current?.querySelector("#toggle-" + group)?.focus();
        setGroup(null);
      } else if (mobile) {
        menuButton.current?.focus();
        setMobile(false);
      }
    }
  }

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return searchIndex
      .filter((item) => {
        const hay = [item.title, item.titleEn, item.summary, item.summaryEn, item.extra]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      })
      .slice(0, 8);
  }, [query, searchIndex]);

  function isItemActive(item) {
    const seg = firstSegment(item.href);
    if (seg && (seg === page || seg === current)) return true;
    return (item.children || []).some((child) => {
      const childSeg = firstSegment(child.href);
      return childSeg && childSeg === page;
    });
  }

  return (
    <>
      <a className="skip-link" href="#content">
        {t.skipToContent}
      </a>
      <header ref={root} onKeyDown={keyboard}>
        <div className="wrap head">
          <a
            className="brand"
            href="/"
            aria-label={locale === "en" ? settings.organizationEn || settings.organization : settings.organization}
          >
            <BrandLogo variant="header" locale={locale} settings={settings} />
          </a>

          <nav
            id="primary"
            className={"nav" + (mobile ? " open" : "")}
            aria-label={t.mainNavLabel}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setGroup(null);
            }}
          >
            {visibleMenu.map((item, idx) => {
              const key = String(idx);
              const children = (item.children || []).filter((c) => !c.hidden);
              const hasSub = children.length > 0;
              const label = pick(item, "label", locale);
              const href = safeHref(item.href, "/");
              const openNew = Boolean(item.newTab) || isExternal(href);
              const active = isItemActive(item);

              return (
                <div
                  className="nav-group"
                  key={key + href}
                  onPointerEnter={(e) => {
                    if (hasSub && e.pointerType === "mouse" && matchMedia("(min-width:961px)").matches) {
                      setGroup(key);
                    }
                  }}
                  onPointerLeave={(e) => {
                    if (hasSub && e.pointerType === "mouse" && matchMedia("(min-width:961px)").matches) {
                      setGroup(null);
                    }
                  }}
                  onKeyDown={(e) => {
                    if (hasSub && e.key === "ArrowDown") {
                      e.preventDefault();
                      setGroup(key);
                      requestAnimationFrame(() =>
                        document.querySelector("#submenu-" + key + " a")?.focus()
                      );
                    }
                  }}
                >
                  <div className="nav-trigger">
                    <a
                      href={href}
                      target={openNew ? "_blank" : undefined}
                      rel={openNew ? "noopener noreferrer" : undefined}
                      onClick={closeAll}
                      className={active ? "current" : ""}
                      aria-current={active ? "location" : undefined}
                    >
                      {label}
                    </a>
                    {hasSub && (
                      <button
                        type="button"
                        className="sub-toggle"
                        id={"toggle-" + key}
                        aria-expanded={group === key}
                        aria-controls={"submenu-" + key}
                        aria-label={label}
                        onClick={() => setGroup(group === key ? null : key)}
                      />
                    )}
                  </div>
                  {hasSub && (
                    <div className="sub-panel" id={"submenu-" + key} hidden={group !== key}>
                      {children.map((child, cIdx) => {
                        const cHref = safeHref(child.href, "/");
                        const cNew = Boolean(child.newTab) || isExternal(cHref);
                        return (
                          <a
                            key={cIdx + cHref}
                            href={cHref}
                            target={cNew ? "_blank" : undefined}
                            rel={cNew ? "noopener noreferrer" : undefined}
                            onClick={closeAll}
                          >
                            {pick(child, "label", locale)}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="mobile-drawer-extras">
              <SocialLinks socials={settings.socials} className="header-socials-mobile" />
            </div>
          </nav>

          <div className="head-tools">
            <SocialLinks socials={settings.socials} className="header-socials" />
            <span className="tool-divider" aria-hidden="true" />
            <button
              type="button"
              className="icon-tool search-trigger"
              aria-label={t.openSearch}
              aria-expanded={searchOpen}
              onClick={() => {
                setSearchOpen(true);
                setMobile(false);
                setGroup(null);
              }}
            >
              <SearchIconSvg />
            </button>
            <button
              type="button"
              className="lang-toggle"
              aria-label={t.switchLangLabel}
              onClick={toggleLocale}
            >
              {t.switchLangShort}
            </button>
            <button
              type="button"
              ref={menuButton}
              className="menu"
              aria-label={mobile ? t.closeMenu : t.openMenu}
              aria-expanded={mobile}
              aria-controls="primary"
              onClick={() => {
                setMobile(!mobile);
                setGroup(null);
              }}
            >
              {mobile ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {searchOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t.searchTitle}
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="search-modal">
            <div className="search-modal-head">
              <form
                action="/search/"
                method="get"
                className="search-modal-form"
                onSubmit={(e) => {
                  if (!query.trim()) e.preventDefault();
                }}
              >
                <span className="search-modal-icon" aria-hidden="true">
                  <SearchIconSvg />
                </span>
                <input
                  ref={searchInput}
                  type="search"
                  name="q"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchTitle}
                />
                <button type="submit" className="btn gold search-submit-btn">
                  {t.searchButton}
                </button>
              </form>
              <button
                type="button"
                className="modal-close"
                aria-label={t.closeSearch}
                onClick={() => setSearchOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="search-modal-body">
              {!query.trim() ? (
                <p className="search-hint">{t.searchEmpty}</p>
              ) : results.length === 0 ? (
                <p className="search-hint">{t.searchNoResults}</p>
              ) : (
                <>
                  <p className="search-count">{t.searchResultsCount(results.length)}</p>
                  <ul className="search-results-list">
                    {results.map((item, idx) => (
                      <li key={item.href + idx}>
                        <a href={item.href} onClick={() => setSearchOpen(false)}>
                          <span className="search-kind">{t.searchKinds[item.kind] || item.kind}</span>
                          <strong>{locale === "en" ? item.titleEn : item.title}</strong>
                          {(locale === "en" ? item.summaryEn : item.summary) && (
                            <p>{locale === "en" ? item.summaryEn : item.summary}</p>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
