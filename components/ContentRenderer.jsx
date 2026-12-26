"use client";
import { PageHead, SectionLinks, TextSection, Cards, FileRow, BlockRenderer } from "./UI";
import { ProjectList, PreviewForm } from "./Interactions";
import { VideoGallery, PhotoGallery } from "./MediaShowcase";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";
import { isExternal, safeHref, safeMailto, safeSrc, safeTel } from "../lib/utils";

const ABOUT_KNOWN_KEYS = new Set([
  "intro",
  "vision",
  "mission",
  "values",
  "code-of-conduct",
  "method",
  "governance",
]);

export function ContentRenderer({
  page,
  settings,
  detailType,
  sectionLinks = [],
  resourceCategories = [],
  articleCategories = [],
  programs = [],
  projects = [],
  resources = [],
  articles = [],
  fieldReports = [],
  videos = [],
  gallery = [],
}) {
  const { locale, t } = useLocale();
  const data = (page.sections || []).filter((s) => !s.hidden);
  const collections = { programs, projects, articles, resources, fieldReports, videos, gallery };
  const template = page.template || page.slug || "default";

  function renderContactDetails() {
    const email = settings.contactEmail;
    const emailHref = safeMailto(email);
    const phone = settings.contactPhone;
    const phoneHref = safeTel(phone);
    const address = pick(settings, "address", locale);
    const hours = pick(settings, "workingHours", locale);
    if (!email && !phone && !address && !hours) return null;
    return (
      <div className="contact-meta-grid">
        {email && (
          <div className="contact-meta-item">
            <span className="eyebrow">{locale === "en" ? "Email" : "البريد الإلكتروني"}</span>
            {emailHref ? <a href={emailHref}>{email}</a> : <span>{email}</span>}
          </div>
        )}
        {phone && (
          <div className="contact-meta-item">
            <span className="eyebrow">{locale === "en" ? "Phone" : "الهاتف"}</span>
            {phoneHref ? (
              <a href={phoneHref} dir="ltr">
                {phone}
              </a>
            ) : (
              <span dir="ltr">{phone}</span>
            )}
          </div>
        )}
        {address && (
          <div className="contact-meta-item">
            <span className="eyebrow">{locale === "en" ? "Address" : "العنوان"}</span>
            <p>{address}</p>
          </div>
        )}
        {hours && (
          <div className="contact-meta-item">
            <span className="eyebrow">{locale === "en" ? "Working Hours" : "ساعات العمل"}</span>
            <p>{hours}</p>
          </div>
        )}
      </div>
    );
  }

  function renderBody() {
    if (detailType) {
      const detailImg = safeSrc(page.image);
      return (
        <section className="split">
          <div>
            {detailImg && (
              <img
                className="photo-art"
                src={detailImg}
                alt={pick(page, "imageAlt", locale) || pick(page, "title", locale)}
              />
            )}
          </div>
          <article>
            <span className="eyebrow">
              {detailType === "project" ? t.aboutProject : t.mediaCenter}
            </span>
            {data.map((item, idx) => (
              <TextSection key={item.key || idx} item={item} />
            ))}
            <a className="btn line" href={detailType === "project" ? "/projects/" : "/news/"}>
              {t.exploreMore}
            </a>
          </article>
        </section>
      );
    }

    switch (template) {
      case "about": {
        const blocks = Object.fromEntries(data.map((s) => [s.key, s]));
        const extraBlocks = data.filter((s) => !ABOUT_KNOWN_KEYS.has(s.key));
        const governanceReports = resources.filter((r) => r.category === "reports");
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <TextSection item={blocks.intro} />
            <section className="split">
              <div>
                {["vision", "mission"].map((key) => (
                  <TextSection item={blocks[key]} key={key} />
                ))}
              </div>
              {safeSrc(settings.slides?.[0]?.image) && (
                <img
                  className="photo-art"
                  src={safeSrc(settings.slides[0].image)}
                  alt={pick(settings.slides[0], "alt", locale)}
                />
              )}
            </section>
            <section className="topic-section">
              <h2 id="values" tabIndex="-1">
                {pick(blocks.values, "title", locale) || (locale === "en" ? "Our Values" : "قيمنا")}
              </h2>
              <div className="cards">
                {(settings.values || []).map((item, i) => (
                  <div className="card" key={item.key || i}>
                    <h3>{pick(item, "title", locale)}</h3>
                    <p>{pick(item, "body", locale)}</p>
                  </div>
                ))}
              </div>
            </section>
            <TextSection item={blocks["code-of-conduct"]} />
            <TextSection item={blocks.method} />

            <section className="topic-section governance-about-section">
              <h2 id="governance" tabIndex="-1">
                {pick(blocks.governance, "title", locale) ||
                  (locale === "en" ? "Reports & Transparency" : "التقارير والشفافية")}
              </h2>
              {blocks.governance && (
                <p className="prose governance-intro">{pick(blocks.governance, "body", locale)}</p>
              )}
              <div className="cards governance-cards">
                {governanceReports.map((r, i) => {
                  const fileHref = r.file ? safeHref(r.file, "") : "";
                  return (
                    <div key={i} className="card governance-card">
                      <span className="num">{t.docLabel}</span>
                      <h3>{pick(r, "title", locale)}</h3>
                      <p>{pick(r, "description", locale) || (fileHref ? t.viewDocument : t.filePending)}</p>
                      {fileHref ? (
                        <a
                          href={fileHref}
                          className="program-link"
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
                })}
              </div>
            </section>
            {extraBlocks.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );
      }

      case "programs":
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <section>
              <div className="cards">
                {programs.map((p) => {
                  const pImg = safeSrc(p.image);
                  return (
                    <a className="card program-card" id={p.slug} key={p.slug} href="/projects/">
                      {pImg && (
                        <img
                          className="mphoto"
                          src={pImg}
                          alt={pick(p, "imageAlt", locale) || pick(p, "title", locale)}
                          loading="lazy"
                        />
                      )}
                      <h3>{pick(p, "title", locale)}</h3>
                      <p>{pick(p, "summary", locale)}</p>
                    </a>
                  );
                })}
              </div>
            </section>
            {data.length > 0 && (
              <section className="split">
                <h2>{t.howWeWork}</h2>
                <div>
                  {data.map((p, i) => (
                    <div className="list-row" key={p.key || i}>
                      <span className="num">{String(i + 1).padStart(2, "0")}</span>
                      <h3>{pick(p, "title", locale)}</h3>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </>
        );

      case "projects":
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <section>
              <h2 id="list" tabIndex="-1">
                {t.projectsHeading}
              </h2>
              <ProjectList items={projects} />
            </section>
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );

      case "knowledge":
      case "news": {
        const isNews = template === "news";
        const items = isNews ? articles : resources;
        const cats = isNews
          ? articleCategories
          : resourceCategories.filter((c) => c.key !== "reports");
        return (
          <>
            <SectionLinks links={sectionLinks} />
            {cats.map((cat) => {
              const title = pick(cat, "title", locale);
              const group = items.filter((item) => item.category === cat.key);
              return (
                <section className="topic-section" key={cat.key}>
                  <h2 id={cat.key} tabIndex="-1">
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
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );
      }

      case "reports": {
        const institutional = resources.filter((r) => r.category === "reports");
        return (
          <>
            <SectionLinks links={sectionLinks} />
            {fieldReports.length > 0 && (
              <section className="topic-section">
                <div className="cards report-briefs-grid">
                  {fieldReports.map((item) => {
                    const fileHref = item.file ? safeHref(item.file, "") : "";
                    const reportImg = safeSrc(item.image);
                    return (
                      <article key={item.slug} className="card report-brief-card">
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
                        {fileHref && (
                          <a
                            href={fileHref}
                            className="program-link"
                            target={isExternal(fileHref) || fileHref.endsWith(".pdf") ? "_blank" : undefined}
                            rel="noopener noreferrer"
                          >
                            {t.openFile}
                          </a>
                        )}
                      </article>
                    );
                  })}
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
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );
      }

      case "videos":
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <section>
              <VideoGallery items={videos} />
            </section>
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );

      case "gallery":
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <section>
              <PhotoGallery items={gallery} />
            </section>
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );

      case "team":
        return (
          <>
            <SectionLinks links={sectionLinks} />
            <section>
              <h2>{locale === "en" ? "Foundation Team" : "فريق المؤسسة"}</h2>
              <div className="cards">
                {data
                  .filter((s) => s.key !== "partners")
                  .map((s, idx) => (
                    <div className="card" key={s.key || idx}>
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
              {data.map((s, idx) => (
                <TextSection key={s.key || idx} item={s} />
              ))}
              {template === "contact" && renderContactDetails()}
              <details>
                <summary>{t.partnerships}</summary>
                <p>{t.partnershipsDesc}</p>
              </details>
              <details>
                <summary>{t.volunteering}</summary>
                <p>{t.volunteeringDesc}</p>
              </details>
            </div>
            <PreviewForm join={template === "join"} pageSlug={page.slug} />
          </section>
        );

      case "faq":
        return (
          <section>
            {data.map((item, idx) => (
              <details key={item.key || idx}>
                <summary>{pick(item, "title", locale)}</summary>
                <p>{pick(item, "body", locale)}</p>
              </details>
            ))}
          </section>
        );

      default:
        return (
          <>
            <SectionLinks links={sectionLinks} />
            {data.map((item, idx) => (
              <BlockRenderer key={item.key || idx} item={item} collections={collections} pageSlug={page.slug} />
            ))}
          </>
        );
    }
  }

  return (
    <>
      <PageHead page={detailType ? { ...page, image: null } : page} settings={settings} />
      {renderBody()}
    </>
  );
}
