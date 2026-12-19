"use client";
import { useState } from "react";
import { Cards } from "./UI";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";

export function ProjectList({ items }) {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState("");
  const choices = [
    ...new Map(
      items
        .filter((p) => p.category)
        .map((p) => [p.category, pick(p, "category", locale)])
    ).entries(),
  ];
  const visible = filter ? items.filter((p) => p.category === filter) : items;

  return (
    <>
      <div className="filters">
        <button
          type="button"
          aria-pressed={filter === ""}
          className={filter === "" ? "on" : ""}
          onClick={() => setFilter("")}
        >
          {t.allFilter}
        </button>
        {choices.map(([key, label]) => (
          <button
            type="button"
            key={key}
            aria-pressed={filter === key}
            className={filter === key ? "on" : ""}
            onClick={() => setFilter(key)}
          >
            {label}
          </button>
        ))}
      </div>
      {visible.length ? <Cards items={visible} kind="project" /> : <p>{t.emptyProjects}</p>}
    </>
  );
}

export function PreviewForm({ join }) {
  const { t } = useLocale();
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      onChange={() => setDone(false)}
    >
      <h3>{join ? t.formTitleJoin : t.formTitleContact}</h3>
      <label>
        {t.fullName}
        <input required autoComplete="name" />
      </label>
      <label>
        {t.email}
        <input type="email" required autoComplete="email" />
      </label>
      <label>
        {join ? t.interestField : t.messageField}
        <textarea required />
      </label>
      <label className="consent-label">
        <input type="checkbox" required className="consent" />
        <span>
          {t.privacyAgreePrefix}
          <a href="/privacy/">{t.privacyLinkText}</a>.
        </span>
      </label>
      <button type="submit" className="btn gold">
        {t.submitPreview}
      </button>
      <p className="form-status" role="status">
        {done ? t.formStatusDone : t.formStatusIdle}
      </p>
    </form>
  );
}
