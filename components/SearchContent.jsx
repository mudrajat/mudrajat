"use client";
import { useEffect, useMemo, useState } from "react";
import { useLocale } from "./Locale";
import { SearchIconSvg } from "./SocialIcons";

export function SearchContent({ items = [] }) {
  const { locale, t } = useLocale();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q") || "";
    if (q) setQuery(q);
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return items.filter((item) => {
      const hay = [item.title, item.titleEn, item.summary, item.summaryEn, item.extra]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [query, items]);

  return (
    <>
      <div className="page-head">
        <div className="crumb">
          <a href="/">{t.homeBreadcrumb}</a> / {t.searchTitle}
        </div>
        <h1>{t.searchTitle}</h1>
      </div>

      <section className="search-page-section">
        <form
          className="search-page-form"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <span className="search-modal-icon" aria-hidden="true">
            <SearchIconSvg />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            aria-label={t.searchTitle}
            autoFocus
          />
        </form>

        {!query.trim() ? (
          <p className="search-hint">{t.searchEmpty}</p>
        ) : results.length === 0 ? (
          <p className="search-hint">{t.searchNoResults}</p>
        ) : (
          <>
            <p className="search-count">{t.searchResultsCount(results.length)}</p>
            <div className="search-page-results">
              {results.map((item, idx) => (
                <a className="card search-result-card" key={item.href + idx} href={item.href}>
                  <span className="search-kind">{t.searchKinds[item.kind] || item.kind}</span>
                  <h3>{locale === "en" ? item.titleEn : item.title}</h3>
                  {(locale === "en" ? item.summaryEn : item.summary) && (
                    <p>{locale === "en" ? item.summaryEn : item.summary}</p>
                  )}
                </a>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  );
}
