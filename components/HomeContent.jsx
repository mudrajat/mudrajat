"use client";
import Hero from "./Hero";
import { SectionTitle, Cards, BlockRenderer } from "./UI";
import { VideoGallery, PhotoGallery } from "./MediaShowcase";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";
import { isExternal, safeHref, safeSrc } from "../lib/utils";

export function HomeContent({
  page,
  settings,
  menus,
  programs = [],
  projects = [],
  articles = [],
  resources = [],
  fieldReports = [],
  videos = [],
  gallery = [],
}) {
  const { locale, t } = useLocale();
  const sections = page.sections || [];
  const byKey = Object.fromEntries(sections.map((item) => [item.key, item]));
  const featured = projects[0];
  const joinCards = (menus?.joinCards || []).filter((item) => !item.hidden);
  const collections = { programs, projects, articles, resources, fieldReports, videos, gallery };

  function renderSection(sec, idx) {
    if (!sec || sec.hidden) return null;
    const type = sec.type || sec.key || "text";
    if (type === "featured") return null; // Metadata consumed by the knowledge section

    switch (type) {
      case "intro":
        return (
          <div className="home-intro" key={sec.key || idx}>
            <div>
              <span className="eyebrow">{t.introEyebrow}</span>
              <h2>{pick(sec, "title", locale)}</h2>
            </div>
            <p>{pick(sec, "body", locale)}</p>
          </div>
        );

      case "programs":
        return (
          <section className="programs-section" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Our Programs" : "برامجنا")}
              titleHref="/programs/"
            />
            <div className="program-rows">
              {programs.map((p) => {
                const pImg = safeSrc(p.image);
                return (
                  <article className="program-row" key={p.slug}>
                    {pImg && (
                      <a href={"/programs/#" + p.slug} className="program-media-link" tabIndex={-1}>
                        <img
                          className="mphoto"
                          src={pImg}
                          alt={pick(p, "imageAlt", locale) || pick(p, "title", locale)}
                          loading="lazy"
                        />
                      </a>
                    )}
                    <div className="program-row-content">
                      <h3>
                        <a href={"/programs/#" + p.slug}>{pick(p, "title", locale)}</a>
                      </h3>
                      <p>{pick(p, "summary", locale)}</p>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        );

      case "values":
        return (
          <section className="topic-section" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Our Values" : "قيم تقود العمل")}
              titleHref="/about/#values"
            />
            <div className="cards">
              {(settings.values || []).map((item, i) => (
                <div className="card" key={item.key || i}>
                  <h3>{pick(item, "title", locale)}</h3>
                  <p>{pick(item, "body", locale)}</p>
                </div>
              ))}
            </div>
          </section>
        );

      case "knowledge":
        return (
          <section className="knowledge-home-section" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Knowledge" : "معرفة")}
              titleHref="/knowledge/"
            />
            {featured && (
              <a className="overlap" href={"/project/" + encodeURIComponent(featured.slug) + "/"}>
                {safeSrc(featured.image) && (
                  <img
                    className="mphoto"
                    src={safeSrc(featured.image)}
                    alt={pick(featured, "imageAlt", locale) || pick(featured, "title", locale)}
                    loading="lazy"
                  />
                )}
                <div className="overcopy">
                  <span className="eyebrow">{pick(featured, "category", locale)}</span>
                  <h3>{pick(byKey.featured, "title", locale) || pick(featured, "title", locale)}</h3>
                  <p>{pick(byKey.featured, "body", locale) || pick(featured, "summary", locale)}</p>
                </div>
              </a>
            )}
            <Cards items={projects.slice(0, 3)} kind="project" />
          </section>
        );

      case "reports":
        return (
          <section className="media-panel reports-home-panel" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Reports" : "تقارير")}
              titleHref="/reports/"
            />
            <div className="cards report-briefs-grid">
              {fieldReports.slice(0, 3).map((item) => {
                const reportImg = safeSrc(item.image);
                return (
                  <a key={item.slug} href="/reports/" className="card report-brief-card">
                    {reportImg && (
                      <img
                        className="mphoto"
                        src={reportImg}
                        alt={pick(item, "title", locale)}
                        loading="lazy"
                      />
                    )}
                    <span className="tag">{pick(item, "period", locale)}</span>
                    <h3>{pick(item, "title", locale)}</h3>
                    <p>{pick(item, "summary", locale)}</p>
                  </a>
                );
              })}
            </div>
          </section>
        );

      case "videos":
        return (
          <section className="videos-home-section" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Videos" : "الفيديو")}
              titleHref="/videos/"
              href="/videos/"
              label={t.allVideos}
            />
            <VideoGallery items={videos} compact />
          </section>
        );

      case "gallery":
        return (
          <section className="gallery-home-section" key={sec.key || idx}>
            <SectionTitle
              title={pick(sec, "title", locale) || (locale === "en" ? "Photo Gallery" : "معرض الصور")}
              titleHref="/gallery/"
              href="/gallery/"
              label={t.allGallery}
            />
            <PhotoGallery items={gallery} compact />
          </section>
        );

      case "join":
        return (
          <section className="connect-home-section" key={sec.key || idx}>
            <SectionTitle
              title={
                pick(sec, "title", locale) ||
                (locale === "en" ? "Together, We Open New Horizons" : "معًا، نفتح آفاقًا")
              }
            />
            <div className="portraits">
              {joinCards.map((card, i) => {
                const href = safeHref(card.href, "/");
                const openNew = Boolean(card.newTab) || isExternal(href);
                return (
                  <a
                    key={i + href}
                    className="portrait-card"
                    href={href}
                    target={openNew ? "_blank" : undefined}
                    rel={openNew ? "noopener noreferrer" : undefined}
                  >
                    <h3>{pick(card, "label", locale)}</h3>
                  </a>
                );
              })}
            </div>
          </section>
        );

      default:
        return <BlockRenderer key={sec.key || idx} item={sec} collections={collections} pageSlug="home" />;
    }
  }

  return (
    <div className="merged-home">
      <Hero settings={settings} />
      {sections.map((sec, idx) => renderSection(sec, idx))}
    </div>
  );
}
