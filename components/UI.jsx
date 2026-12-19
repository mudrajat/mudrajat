"use client";
import { getSections, sectionUrl } from "../content/navigation";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";

export function SectionTitle({ title, titleHref, href, label }) {
  return (
    <div className="section-top">
      <h2>
        {titleHref ? (
          <a href={titleHref} className="section-heading-link">
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      {href && label && (
        <a href={href} className="section-action-link">
          {label}
        </a>
      )}
    </div>
  );
}

export function SectionLinks({ page }) {
  const { locale, t } = useLocale();
  const items = getSections(page, locale);
  if (!items.length) return null;
  return (
    <nav className="section-links" aria-label={t.pageSectionsLabel}>
      {items.map(([key, label]) => (
        <a key={key} href={sectionUrl(page, key)}>
          {label}
        </a>
      ))}
    </nav>
  );
}

export function PageHead({ page, settings }) {
  const { locale, t } = useLocale();
  const title = pick(page, "title", locale);
  const summary = pick(page, "summary", locale);
  const org = pick(settings, "organization", locale);

  return (
    <>
      <div className="page-head">
        <div className="crumb">
          <a href="/">{t.homeBreadcrumb}</a> / {title}
        </div>
        {org && <span className="eyebrow">{org}</span>}
        <h1>{title}</h1>
        {summary && <p>{summary}</p>}
      </div>
      {page.image && (
        <figure className="inner-cover">
          <img src={page.image} alt={pick(page, "imageAlt", locale) || title} />
        </figure>
      )}
    </>
  );
}

export function TextSection({ item }) {
  const { locale } = useLocale();
  if (!item) return null;
  const title = pick(item, "title", locale);
  const body = pick(item, "body", locale);
  return (
    <section className="topic-section">
      <h2 id={item.key} tabIndex="-1">
        {title}
      </h2>
      {body && <p className="prose">{body}</p>}
    </section>
  );
}

export function Cards({ items, kind }) {
  const { locale } = useLocale();
  return (
    <div className="cards mtiles">
      {items.map((item) => {
        const title = pick(item, "title", locale);
        const summary = pick(item, "summary", locale);
        const alt = pick(item, "imageAlt", locale) || title;
        return (
          <a
            className="card"
            key={item.slug}
            href={"/" + kind + "/" + encodeURIComponent(item.slug) + "/"}
          >
            {item.image && <img className="mphoto" src={item.image} alt={alt} loading="lazy" />}
            <h3>{title}</h3>
            <p>{summary}</p>
          </a>
        );
      })}
    </div>
  );
}

export function FileRow({ item }) {
  const { locale, t } = useLocale();
  const title = pick(item, "title", locale);
  const desc = pick(item, "description", locale);
  return (
    <div className="list-row">
      <div className="list-row-copy">
        <h3>{title}</h3>
        {desc && <p>{desc}</p>}
      </div>
      {item.file ? (
        <a className="program-link" href={item.file}>
          {t.openFile}
        </a>
      ) : (
        <span className="tag">{t.filePending}</span>
      )}
    </div>
  );
}
