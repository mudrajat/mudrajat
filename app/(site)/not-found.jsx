"use client";
import { useLocale } from "../../components/Locale";

export default function Missing() {
  const { t } = useLocale();
  return (
    <div className="empty">
      <span className="eyebrow">404</span>
      <h1>{t.notFoundTitle}</h1>
      <p>{t.notFoundDesc}</p>
      <a href="/" className="btn gold">
        {t.backHome}
      </a>
    </div>
  );
}
