"use client";
import { useLocale } from "./Locale";
import { BrandLogo } from "./BrandLogo";
import { SocialLinks } from "./SocialIcons";
import { pick } from "../content/i18n";
import { isExternal, safeHref } from "../lib/utils";

export function Footer({ settings, menu = [] }) {
  const { locale, t } = useLocale();
  const year =
    locale === "en"
      ? String(new Date().getFullYear())
      : new Intl.NumberFormat("ar-YE", { useGrouping: false, numberingSystem: "arab" }).format(
          new Date().getFullYear()
        );

  const orgName =
    locale === "en" ? settings.organizationEn || settings.organization : settings.organization;
  const footerDesc = locale === "en" ? settings.footerEn || settings.footer : settings.footer;
  const ctaHref = safeHref(settings.footerCtaHref || "/contact/", "/contact/");
  const visibleLinks = (menu || []).filter((item) => !item.hidden);

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="/" className="footer-logo-link" aria-label={orgName}>
              <BrandLogo variant="footer" locale={locale} settings={settings} />
            </a>
            <p className="footer-desc">{footerDesc}</p>
            <SocialLinks socials={settings.socials} className="footer-socials" />
          </div>

          <div className="footer-cta-col">
            <span className="eyebrow">{t.footerEyebrow}</span>
            <h3>{t.footerHeading}</h3>
            <a href={ctaHref} className="footer-cta-link">
              {t.footerCta}
            </a>
          </div>
        </div>

        <nav className="links footer-links" aria-label={t.mainNavLabel}>
          {visibleLinks.map((item, idx) => {
            const href = safeHref(item.href, "/");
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

        <div className="foot-bottom">
          <span>
            {orgName} © {year}
          </span>
        </div>
      </div>
    </footer>
  );
}
