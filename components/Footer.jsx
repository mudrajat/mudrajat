"use client";
import { getPageName } from "../content/navigation";
import { useLocale } from "./Locale";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";

const footerLinkKeys = [
  "about",
  "code-of-conduct",
  "programs",
  "knowledge",
  "reports",
  "videos",
  "gallery",
  "team",
  "join",
  "contact",
  "faq",
  "privacy",
];

export function Footer({ settings }) {
  const { locale, t } = useLocale();
  const year =
    locale === "en"
      ? String(new Date().getFullYear())
      : new Intl.NumberFormat("ar-YE", { useGrouping: false, numberingSystem: "arab" }).format(
          new Date().getFullYear()
        );

  const orgName = locale === "en" ? settings.organizationEn || settings.organization : settings.organization;
  const footerDesc = locale === "en" ? settings.footerEn || settings.footer : settings.footer;

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="/" className="footer-logo-link" aria-label={orgName}>
              <BrandLogo variant="footer" locale={locale} />
            </a>
            <p className="footer-desc">{footerDesc}</p>
            <SocialLinks socials={settings.socials} className="footer-socials" />
          </div>

          <div className="footer-cta-col">
            <span className="eyebrow">{t.footerEyebrow}</span>
            <h3>{t.footerHeading}</h3>
            <a href="/contact/" className="footer-cta-link">
              {t.footerCta}
            </a>
          </div>
        </div>

        <nav className="links footer-links" aria-label={t.mainNavLabel}>
          {footerLinkKeys.map((p) => (
            <a key={p} href={"/" + p + "/"}>
              {getPageName(p, locale)}
            </a>
          ))}
        </nav>

        <div className="foot-bottom">
          <span>
            {orgName} © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
