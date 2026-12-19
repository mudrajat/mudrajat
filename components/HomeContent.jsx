"use client";
import Hero from "./Hero";
import { SectionTitle, Cards } from "./UI";
import { VideoGallery, PhotoGallery } from "./MediaShowcase";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";

export function HomeContent({ page, settings, programs, projects, fieldReports, videos, gallery }) {
  const { locale, t } = useLocale();
  const s = Object.fromEntries((page.sections || []).map((item) => [item.key, item]));
  const featured = projects[0];

  return (
    <div className="merged-home">
      <Hero settings={settings} />

      {s.intro && (
        <div className="home-intro">
          <div>
            <span className="eyebrow">{t.introEyebrow}</span>
            <h2>{pick(s.intro, "title", locale)}</h2>
          </div>
          <p>{pick(s.intro, "body", locale)}</p>
        </div>
      )}

      {/* Programs section: heading "برامجنا" is a direct hyperlink; removed "جميع البرامج", intro paragraph, "01/02/03 / مجال العمل", and "تعرّف على المجال" */}
      <section className="programs-section">
        <SectionTitle title={pick(s.programs, "title", locale) || (locale === "en" ? "Our Programs" : "برامجنا")} titleHref="/programs/" />
        <div className="program-rows">
          {programs.map((p) => (
            <article className="program-row" key={p.slug}>
              {p.image && (
                <a href={"/programs/#" + p.slug} className="program-media-link" tabIndex={-1}>
                  <img
                    className="mphoto"
                    src={p.image}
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
          ))}
        </div>
      </section>

      {/* Values dark band: "عن المؤسسة" replaced with "مدونة السلوك" */}
      <section className="m-dark">
        <SectionTitle
          title={pick(s.values, "title", locale) || (locale === "en" ? "Values Guiding Our Work" : "قيم تقود العمل")}
          href="/about/#code-of-conduct"
          label={t.codeOfConduct}
        />
        <div className="cards">
          {(settings.values || []).map((v) => (
            <a className="card" href="/about/#values" key={v.key}>
              <h3>{pick(v, "title", locale)}</h3>
              <p>{pick(v, "body", locale)}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Knowledge section: replaced "مشاريع ومبادرات" with "معرفة", removed "جميع المشاريع" and "استكشف المشروع" */}
      <section className="knowledge-home-section">
        <SectionTitle
          title={pick(s.knowledge, "title", locale) || (locale === "en" ? "Knowledge" : "معرفة")}
          titleHref="/knowledge/"
        />
        {featured && (
          <a className="overlap" href={"/project/" + encodeURIComponent(featured.slug) + "/"}>
            {featured.image && (
              <img
                className="mphoto"
                src={featured.image}
                alt={pick(featured, "imageAlt", locale) || pick(featured, "title", locale)}
                loading="lazy"
              />
            )}
            <div className="overcopy">
              <span className="eyebrow">{pick(featured, "category", locale)}</span>
              <h3>{pick(s.featured, "title", locale) || pick(featured, "title", locale)}</h3>
              <p>{pick(s.featured, "body", locale) || pick(featured, "summary", locale)}</p>
            </div>
          </a>
        )}
        <Cards items={projects.slice(0, 3)} kind="project" />
      </section>

      {/* Reports section: replaced "من المجتمع" with "تقارير", removed "الأخبار والقصص", removed community stories text and "استكشف الأخبار" */}
      <section className="media-panel reports-home-panel">
        <SectionTitle
          title={pick(s.reports, "title", locale) || (locale === "en" ? "Reports" : "تقارير")}
          titleHref="/reports/"
        />
        <div className="cards report-briefs-grid">
          {fieldReports.slice(0, 3).map((item) => (
            <a key={item.slug} href="/reports/" className="card report-brief-card">
              {item.image && (
                <img
                  className="mphoto"
                  src={item.image}
                  alt={pick(item, "title", locale)}
                  loading="lazy"
                />
              )}
              <span className="tag">{pick(item, "period", locale)}</span>
              <h3>{pick(item, "title", locale)}</h3>
              <p>{pick(item, "summary", locale)}</p>
            </a>
          ))}
        </div>
      </section>

      {/* New Video window section */}
      <section className="videos-home-section">
        <SectionTitle
          title={pick(s.videos, "title", locale) || (locale === "en" ? "Videos" : "الفيديو")}
          titleHref="/videos/"
          href="/videos/"
          label={t.allVideos}
        />
        <VideoGallery items={videos} compact />
      </section>

      {/* New Photo Gallery window section */}
      <section className="gallery-home-section">
        <SectionTitle
          title={pick(s.gallery, "title", locale) || (locale === "en" ? "Photo Gallery" : "معرض الصور")}
          titleHref="/gallery/"
          href="/gallery/"
          label={t.allGallery}
        />
        <PhotoGallery items={gallery} compact />
      </section>

      {/* Join & Connect section: removed "طرق المشاركة" and removed "اعرف المزيد" from all 4 cards */}
      <section className="connect-home-section">
        <SectionTitle
          title={pick(s.join, "title", locale) || (locale === "en" ? "Together, We Open New Horizons" : "معًا، نفتح آفاقًا")}
        />
        <div className="portraits">
          {t.joinCards.map(([label, href]) => (
            <a key={label} className="portrait-card" href={href}>
              <h3>{label}</h3>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
