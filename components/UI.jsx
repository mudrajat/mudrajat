"use client";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";
import { isExternal, safeHref, safeSrc, youtubeEmbed } from "../lib/utils";
import { PreviewForm } from "./Interactions";
import { PhotoGallery, VideoGallery } from "./MediaShowcase";

export function SectionTitle({ title, titleHref, href, label }) {
  return (
    <div className="section-top">
      <h2>
        {titleHref ? (
          <a href={safeHref(titleHref, "/")} className="section-heading-link">
            {title}
          </a>
        ) : (
          title
        )}
      </h2>
      {href && label && (
        <a href={safeHref(href, "/")} className="section-action-link">
          {label}
        </a>
      )}
    </div>
  );
}

export function SectionLinks({ links = [] }) {
  const { locale, t } = useLocale();
  if (!links.length) return null;
  return (
    <nav className="section-links" aria-label={t.pageSectionsLabel}>
      {links.map((item, idx) => {
        const href = safeHref(item.href, "#");
        const openNew = Boolean(item.newTab) || isExternal(href);
        return (
          <a
            key={idx + href}
            href={href}
            target={openNew ? "_blank" : undefined}
            rel={openNew ? "noopener noreferrer" : undefined}
          >
            {pick(item, "label", locale)}
          </a>
        );
      })}
    </nav>
  );
}

export function PageHead({ page, settings }) {
  const { locale, t } = useLocale();
  const title = pick(page, "title", locale);
  const summary = pick(page, "summary", locale);
  const org = pick(settings, "organization", locale);
  const cover = safeSrc(page.image);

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
      {cover && (
        <figure className="inner-cover">
          <img src={cover} alt={pick(page, "imageAlt", locale) || title} />
        </figure>
      )}
    </>
  );
}

export function TextSection({ item }) {
  const { locale } = useLocale();
  if (!item || item.hidden) return null;
  const title = pick(item, "title", locale);
  const body = pick(item, "body", locale);
  const btnLabel = pick(item, "buttonLabel", locale);
  const btnHref = item.buttonHref ? safeHref(item.buttonHref, "") : "";
  return (
    <section className="topic-section">
      {title && (
        <h2 id={item.key || undefined} tabIndex="-1">
          {title}
        </h2>
      )}
      {body && <p className="prose">{body}</p>}
      {btnLabel && btnHref && (
        <p className="block-cta-wrap">
          <a
            className="btn gold"
            href={btnHref}
            target={isExternal(btnHref) ? "_blank" : undefined}
            rel={isExternal(btnHref) ? "noopener noreferrer" : undefined}
          >
            {btnLabel}
          </a>
        </p>
      )}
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
        const img = safeSrc(item.image);
        return (
          <a
            className="card"
            key={item.slug || item.id}
            href={"/" + kind + "/" + encodeURIComponent(item.slug) + "/"}
          >
            {img && <img className="mphoto" src={img} alt={alt} loading="lazy" />}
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
  const fileHref = item.file ? safeHref(item.file, "") : "";
  return (
    <div className="list-row">
      <div className="list-row-copy">
        <h3>{title}</h3>
        {desc && <p>{desc}</p>}
      </div>
      {fileHref ? (
        <a
          className="program-link"
          href={fileHref}
          target={isExternal(fileHref) || fileHref.endsWith(".pdf") ? "_blank" : undefined}
          rel="noopener noreferrer"
        >
          {t.openFile}
        </a>
      ) : (
        <span className="tag">{t.filePending}</span>
      )}
    </div>
  );
}

/** Renders any flexible CMS block (used on custom pages, extra sections on built-in pages, and custom home blocks). */
export function BlockRenderer({ item, collections = {}, pageSlug = "" }) {
  const { locale, t } = useLocale();
  if (!item || item.hidden) return null;

  const type = item.type || "text";
  const title = pick(item, "title", locale);
  const body = pick(item, "body", locale);
  const btnLabel = pick(item, "buttonLabel", locale);
  const btnHref = item.buttonHref ? safeHref(item.buttonHref, "") : "";

  switch (type) {
    case "media": {
      const img = safeSrc(item.image);
      return (
        <section className="topic-section split" id={item.key || undefined}>
          <div>
            {title && <h2 tabIndex="-1">{title}</h2>}
            {body && <p className="prose">{body}</p>}
            {btnLabel && btnHref && (
              <p className="block-cta-wrap">
                <a
                  className="btn gold"
                  href={btnHref}
                  target={isExternal(btnHref) ? "_blank" : undefined}
                  rel={isExternal(btnHref) ? "noopener noreferrer" : undefined}
                >
                  {btnLabel}
                </a>
              </p>
            )}
          </div>
          {img && <img className="photo-art" src={img} alt={pick(item, "imageAlt", locale) || title} loading="lazy" />}
        </section>
      );
    }

    case "image": {
      const img = safeSrc(item.image);
      if (!img) return null;
      return (
        <section className="topic-section" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          <figure className="inner-cover block-image">
            <img src={img} alt={pick(item, "imageAlt", locale) || title} loading="lazy" />
            {body && <figcaption className="block-caption">{body}</figcaption>}
          </figure>
        </section>
      );
    }

    case "cards": {
      const list = Array.isArray(item.items) ? item.items : [];
      return (
        <section className="topic-section" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          {body && <p className="prose">{body}</p>}
          <div className="cards">
            {list.map((card, idx) => {
              const cTitle = pick(card, "title", locale);
              const cBody = pick(card, "body", locale);
              const cImg = safeSrc(card.image);
              const cHref = card.href ? safeHref(card.href, "") : "";
              const inner = (
                <>
                  {cImg && <img className="mphoto" src={cImg} alt={cTitle} loading="lazy" />}
                  {cTitle && <h3>{cTitle}</h3>}
                  {cBody && <p>{cBody}</p>}
                </>
              );
              return cHref ? (
                <a
                  key={idx}
                  className="card"
                  href={cHref}
                  target={isExternal(cHref) ? "_blank" : undefined}
                  rel={isExternal(cHref) ? "noopener noreferrer" : undefined}
                >
                  {inner}
                </a>
              ) : (
                <div key={idx} className="card">
                  {inner}
                </div>
              );
            })}
          </div>
        </section>
      );
    }

    case "faq": {
      const list = Array.isArray(item.items) ? item.items : [];
      return (
        <section className="topic-section" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          {body && <p className="prose">{body}</p>}
          {list.map((qa, idx) => (
            <details key={idx}>
              <summary>{pick(qa, "title", locale)}</summary>
              <p>{pick(qa, "body", locale)}</p>
            </details>
          ))}
        </section>
      );
    }

    case "button":
      return (
        <section className="topic-section block-cta-panel" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          {body && <p className="prose">{body}</p>}
          {btnLabel && btnHref && (
            <a
              className="btn gold"
              href={btnHref}
              target={isExternal(btnHref) ? "_blank" : undefined}
              rel={isExternal(btnHref) ? "noopener noreferrer" : undefined}
            >
              {btnLabel}
            </a>
          )}
        </section>
      );

    case "youtube": {
      const embed = youtubeEmbed(item.videoUrl, false);
      if (!embed) return null;
      return (
        <section className="topic-section" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          {body && <p className="prose">{body}</p>}
          <div className="block-youtube">
            <iframe
              src={embed}
              title={title || "YouTube Video"}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </section>
      );
    }

    case "collection": {
      const colName = item.collection || "projects";
      const raw = collections[colName] || [];
      const limit = Number(item.limit) > 0 ? Number(item.limit) : raw.length;
      const slice = raw.slice(0, limit);
      return (
        <section className="topic-section" id={item.key || undefined}>
          {title && <h2 tabIndex="-1">{title}</h2>}
          {colName === "projects" && <Cards items={slice} kind="project" />}
          {colName === "articles" && <Cards items={slice} kind="article" />}
          {colName === "programs" && (
            <div className="cards">
              {slice.map((p) => {
                const pImg = safeSrc(p.image);
                return (
                  <a className="card program-card" key={p.slug} href={"/programs/#" + p.slug}>
                    {pImg && <img className="mphoto" src={pImg} alt={pick(p, "title", locale)} loading="lazy" />}
                    <h3>{pick(p, "title", locale)}</h3>
                    <p>{pick(p, "summary", locale)}</p>
                  </a>
                );
              })}
            </div>
          )}
          {colName === "resources" && slice.map((r, i) => <FileRow key={i} item={r} />)}
          {colName === "fieldReports" && (
            <div className="cards report-briefs-grid">
              {slice.map((r) => {
                const rImg = safeSrc(r.image);
                return (
                  <article key={r.slug} className="card report-brief-card">
                    {rImg && <img className="mphoto" src={rImg} alt={pick(r, "title", locale)} loading="lazy" />}
                    {pick(r, "period", locale) && <span className="tag">{pick(r, "period", locale)}</span>}
                    <h3>{pick(r, "title", locale)}</h3>
                    <p>{pick(r, "summary", locale)}</p>
                  </article>
                );
              })}
            </div>
          )}
          {colName === "videos" && <VideoGallery items={slice} />}
          {colName === "gallery" && <PhotoGallery items={slice} />}
        </section>
      );
    }

    case "form":
      return (
        <section className="topic-section split" id={item.key || undefined}>
          <div>
            {title && <h2 tabIndex="-1">{title}</h2>}
            {body && <p className="prose">{body}</p>}
          </div>
          <PreviewForm join={item.formType === "join"} pageSlug={pageSlug} />
        </section>
      );

    default:
      return <TextSection item={item} />;
  }
}
