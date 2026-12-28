"use client";
import { useId } from "react";
import { safeSrc } from "../lib/utils";

export function BrandMark({ tone = "dark", className = "" }) {
  const rawId = useId();
  const maskId = "mudrajat-sun-mask-" + rawId.replace(/:/g, "");
  const barColor = tone === "light" ? "#F6F0E6" : "#1E1C1A";
  const sunColor = tone === "light" ? "#F8D885" : "#F1CE7E";

  return (
    <svg
      className={"brand-mark-svg " + className}
      viewBox="0 0 116 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <mask id={maskId}>
          <rect x="0" y="0" width="116" height="80" fill="white" />
          <polygon points="34,34 83,16 83,35 34,47" fill="black" />
          <polygon points="20,49 91,31 91,51 20,62" fill="black" />
          <polygon points="8,64 100,48 100,76 8,76" fill="black" />
        </mask>
      </defs>
      <circle cx="81" cy="29" r="21" fill={sunColor} mask={`url(#${maskId})`} />
      <polygon points="37,35 79,19.5 79,32 37,43.5" fill={barColor} />
      <polygon points="24,50 87,34 87,47 24,58.5" fill={barColor} />
      <polygon points="12,65 96,50.5 96,72 12,72" fill={barColor} />
    </svg>
  );
}

export function BrandLogo({ variant = "header", locale = "ar", settings = {} }) {
  const brand =
    locale === "en"
      ? settings.brandEn || settings.brand || "Mudrajat Development"
      : settings.brand || "مُدرجات للتنمية";
  const org =
    locale === "en"
      ? settings.organizationEn || settings.organization || "Mudarajat Development Foundation"
      : settings.organization || "مؤسسة مُدرجات للتنمية";
  const customLogo = safeSrc(settings.logoImage);

  if (variant === "footer") {
    return (
      <div className="brand-footer-lockup">
        {customLogo ? (
          <img src={customLogo} alt={org} className="brand-logo-img is-footer" />
        ) : (
          <BrandMark tone="light" className="brand-mark-footer" />
        )}
        <span className="brand-footer-title">{org}</span>
      </div>
    );
  }

  return (
    <span className="brand-header-lockup">
      {customLogo ? (
        <img src={customLogo} alt={brand} className="brand-logo-img is-header" />
      ) : (
        <BrandMark tone="dark" className="brand-mark-header" />
      )}
      <span className="brand-wordmark">{brand}</span>
    </span>
  );
}
