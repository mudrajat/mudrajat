"use client";
import { useLocale } from "./Locale";
import { safeHref } from "../lib/utils";

function SocialIconSvg({ name }) {
  switch (name) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M13.5 21v-7.65h2.57l.38-2.98H13.5V8.47c0-.86.24-1.45 1.48-1.45h1.58V4.35A21.2 21.2 0 0 0 14.26 4.2c-2.28 0-3.84 1.39-3.84 3.95v2.22H7.84v2.98h2.58V21z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5A1.96 1.96 0 1 0 5.25 7.42A1.96 1.96 0 0 0 5.25 3.5ZM20.44 13.02C20.44 9.75 18.7 8.22 16.38 8.22C14.5 8.22 13.66 9.25 13.19 9.98V8.5H9.82C9.86 9.45 9.82 19.5 9.82 19.5H13.19V13.36C13.19 13.03 13.21 12.7 13.31 12.46C13.57 11.81 14.17 11.14 15.17 11.14C16.48 11.14 17.07 12.14 17.07 13.61V19.5H20.44V13.02Z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M21.58 7.19a2.51 2.51 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42a2.51 2.51 0 0 0-1.76 1.77C2 8.77 2 12.04 2 12.04s0 3.27.42 4.85a2.51 2.51 0 0 0 1.76 1.77C5.75 19.08 12 19.08 12 19.08s6.25 0 7.82-.42a2.51 2.51 0 0 0 1.76-1.77c.42-1.58.42-4.85.42-4.85s0-3.27-.42-4.85ZM10 15.05V9.03l5.2 3.01-5.2 3.01Z" />
        </svg>
      );
    default:
      return null;
  }
}

export function SearchIconSvg() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.8-3.8" />
    </svg>
  );
}

export function SocialLinks({ socials = [], className = "" }) {
  const { locale, t } = useLocale();
  if (!socials.length) return null;

  return (
    <div className={"social-links " + className} aria-label={t.followUs}>
      {socials.map((item, idx) => {
        const href = safeHref(item.href, "");
        if (!href) return null;
        const label = locale === "en" ? item.labelEn || item.label : item.label;
        return (
          <a
            key={(item.key || "social") + idx}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label={label}
            title={label}
          >
            <SocialIconSvg name={item.key} />
          </a>
        );
      })}
    </div>
  );
}
