"use client";
import { getSections } from "../content/navigation";
import { PageHead, SectionLinks, TextSection, Cards, FileRow } from "./UI";
import { ProjectList, PreviewForm } from "./Interactions";
import { VideoGallery, PhotoGallery } from "./MediaShowcase";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";

export function ContentRenderer({
  page,
  settings,
  detailType,
  programs = [],
  projects = [],
  resources = [],
  articles = [],
  fieldReports = [],
  videos = [],
  gallery = [],
}) {
  const { locale, t } = useLocale();
  const data = page.sections || [];

  function renderBody() {
    if (detailType) {
      return (
        <section className="split">
          <div>
            {page.image && (
              <img
                className="photo-art"
                src={page.image}
                alt={pick(page, "imageAlt", locale) || pick(page, "title", locale)}
              />
            )}
          </div>
          <article>
            <span className="eyebrow">
              {detailType === "project" ? t.aboutProject : t.mediaCenter}
            </span>
            {data.map((item) => (
              <TextSection key={item.key} item={item} />
            ))}
            <a className="btn line" href={detailType === "project" ? "/projects/" : "/news/"}>
              {t.exploreMore}
            </a>
          </article>
        </section>
      );
    }

    switch (page.slug) {
      case "about": {
        const blocks = Object.fromEntries(data.map((s) => [s.key, s]));
        const governanceReports = resources.filter((r) => r.category === "reports");
        return (
          <>
            <SectionLinks page="about" />
            <TextSection item={blocks.intro} />
            <section className="split">
              <div>
                {["vision", "mission"].map((key) => (
                  <TextSection item={blocks[key]} key={key} />
                ))}
              </div>
              {settings.slides?.[0]?.image && (
                <img
                  className="photo-art"
                  src={settings.slides[0].image}
                  alt={pick(settings.slides[0], "alt", locale)}
                />
              )}
            </section>
            <section className="topic-section">
              <h2 id="values" tabIndex="-1">
                {pick(blocks.values, "title", locale) || (locale === "en" ? "Our Values" : "قيمنا")}
              </h2>
              <div className="cards">
                {(settings.values || []).map((item) => (
                  <div className="card" key={item.key}>
                    <h3>{pick(item, "title", locale)}</h3>
                    <p>{pick(item, "body", locale)}</p>
                  </div>
                ))}
              </div>
            </section>
            <TextSection item={blocks["code-of-conduct"]} />
            <TextSection item={blocks.method} />

            {/* Full Reports & Transparency / Governance section relocated from Homepage into "Who We Are" */}
            <section className="topic-section governance-about-section">
              <h2 id="governance" tabIndex="-1">
                {pick(blocks.governance, "title", locale) ||
                  (locale === "en" ? "Reports & Transparency" : "التقارير والشفافية")}
              </h2>
              {blocks.governance && (
                <p className="prose governance-intro">{pick(blocks.governance, "body", locale)}</p>
              )}
              <div className="cards governance-cards">
                {governanceReports.map((r, i) => (
                  <div key={i} className="card governance-card">
                    <span className="num">{t.docLabel}</span>
                    <h3>{pick(r, "title", locale)}</h3>
                    <p>{pick(r, "description", locale) || (r.file ? t.viewDocument : t.filePending)}</p>
                    {r.file ? (
                      <a href={r.file} className="program-link">
                        {t.openFile}
                      </a>
                    ) : (
                      <span className="tag">{t.filePending}</span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </>
        );
      }

      case "programs":
        return (
          <>
            <section>
              <div className="cards">
                {programs.map((p) => (
                  <a className="card program-card" id={p.slug} key={p.slug} href="/projects/">
                    {p.image && (
                      <img
                        className="mphoto"
                        src={p.image}
                        alt={pick(p, "imageAlt", locale) || pick(p, "title", locale)}
                        loading="lazy"
                      />
                    )}
                    <h3>{pick(p, "title", locale)}</h3>
                    <p>{pick(p, "summary", locale)}</p>
                  </a>
                ))}
              </div>
            </section>
            <section className="split">
              <h2>{t.howWeWork}</h2>
              <div>
                {data.map((p, i) => (
                  <div className="list-row" key={p.key}>
                    <span className="num">{String(i + 1).padStart(2, "0")}</span>
                    <h3>{pick(p, "title", locale)}</h3>
                  </div>
                ))}
              </div>
            </section>
          </>
        );

      case "projects":
        return (
          <>
            <SectionLinks page="projects" />
            <section>
              <h2 id="list" tabIndex="-1">
                {t.projectsHeading}
              </h2>
              <ProjectList items={projects} />
            </section>
          </>
        );

      case "knowledge":
      case "news": {
        const isNews = page.slug === "news";
        const items = isNews ? articles : resources;
        return (
          <>
            <SectionLinks page={page.slug} />
            {getSections(page.slug, locale)
              .filter(([key]) => key !== "projects")
              .map(([key, title]) => {
                const group = items.filter((item) => item.category === key);
                return (
                  <section className="topic-section" key={key}>
                    <h2 id={key} tabIndex="-1">
                      {title}
                    </h2>
                    {!group.length ? (
                      <p>{t.emptySection(title)}</p>
                    ) : isNews ? (
                      <Cards items={group} kind="article" />
                    ) : (
                      group.map((item, i) => <FileRow key={i} item={item} />)
                    )}
                  </section>
                );
              })}
          </>
        );
      }

      case "reports": {
        const institutional = resources.filter((r) => r.category === "reports");
        return (
          <>
            {fieldReports.length > 0 && (
              <section className="topic-section">
                <div className="cards report-briefs-grid">
                  {fieldReports.map((item) => (
                    <article key={item.slug} className="card report-brief-card">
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
                    </article>
                  ))}
                </div>
              </section>
            )}
            <section className="topic-section">
              <h2>{locale === "en" ? "Institutional Documents" : "وثائق وتقارير المؤسسة"}</h2>
              {institutional.length ? (
                institutional.map((r, i) => <FileRow key={i} item={r} />)
              ) : (
                <p>{t.emptyReports}</p>
              )}
            </section>
          </>
        );
      }

      case "videos":
        return (
          <section>
            <VideoGallery items={videos} />
          </section>
        );

      case "gallery":
        return (
          <section>
            <PhotoGallery items={gallery} />
          </section>
        );

      case "team":
        return (
          <>
            <section>
              <h2>{locale === "en" ? "Foundation Team" : "فريق المؤسسة"}</h2>
              <div className="cards">
                {data
                  .filter((s) => s.key !== "partners")
                  .map((s) => (
                    <div className="card" key={s.key}>
                      <span className="eyebrow">{pick(s, "title", locale)}</span>
                      <h3>{pick(s, "body", locale)}</h3>
                    </div>
                  ))}
              </div>
            </section>
            <TextSection item={data.find((s) => s.key === "partners")} />
          </>
        );

      case "join":
      case "contact":
        return (
          <section className="split">
            <div>
              {data.map((s) => (
                <TextSection key={s.key} item={s} />
              ))}
              <details>
                <summary>{t.partnerships}</summary>
                <p>{t.partnershipsDesc}</p>
              </details>
              <details>
                <summary>{t.volunteering}</summary>
                <p>{t.volunteeringDesc}</p>
              </details>
              <p className="notice">{t.formPreviewNotice}</p>
            </div>
            <PreviewForm join={page.slug === "join"} />
          </section>
        );

      case "faq":
        return (
          <section>
            {data.map((item) => (
              <details key={item.key}>
                <summary>{pick(item, "title", locale)}</summary>
                <p>{pick(item, "body", locale)}</p>
              </details>
            ))}
          </section>
        );

      default:
        return data.map((item) => <TextSection key={item.key} item={item} />);
    }
  }

  return (
    <>
      <PageHead page={detailType ? { ...page, image: null } : page} settings={settings} />
      {renderBody()}
    </>
  );
}
