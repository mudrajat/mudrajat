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

export function PreviewForm({ join, pageSlug = "" }) {
  const { locale, t } = useLocale();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [errorText, setErrorText] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    setErrorText("");
    try {
      const res = await fetch("/api/submissions/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: join ? "join" : "contact",
          name,
          email,
          message,
          consent,
          website,
          locale,
          page: pageSlug,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        setStatus("error");
        setErrorText(json.error || (locale === "en" ? "Could not send message." : "تعذّر إرسال الرسالة."));
        return;
      }
      setStatus("done");
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
    } catch {
      setStatus("error");
      setErrorText(locale === "en" ? "Network error. Please try again." : "خطأ في الاتصال. يرجى المحاولة مرة أخرى.");
    }
  }

  return (
    <form onSubmit={onSubmit}>
      <h3>{join ? t.formTitleJoin : t.formTitleContact}</h3>
      {/* Honeypot */}
      <div style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }} aria-hidden="true">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
        </label>
      </div>
      <label>
        {t.fullName}
        <input
          required
          autoComplete="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
        />
      </label>
      <label>
        {t.email}
        <input
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
        />
      </label>
      <label>
        {join ? t.interestField : t.messageField}
        <textarea
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (status !== "idle") setStatus("idle");
          }}
        />
      </label>
      <label className="consent-label">
        <input
          type="checkbox"
          required
          className="consent"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>
          {t.privacyAgreePrefix}
          <a href="/privacy/">{t.privacyLinkText}</a>.
        </span>
      </label>
      <button type="submit" className="btn gold" disabled={status === "sending"}>
        {status === "sending"
          ? locale === "en"
            ? "Sending..."
            : "جاري الإرسال..."
          : t.submitPreview}
      </button>
      {status === "done" && (
        <p className="form-status is-success" role="status">
          {locale === "en"
            ? "Thank you! Your message has been received by Mudrajat team."
            : "شكرًا لتواصلك! تم استلام رسالتك بنجاح وسيتم مراجعتها من فريق المؤسسة."}
        </p>
      )}
      {status === "error" && (
        <p className="form-status is-error" role="alert">
          {errorText}
        </p>
      )}
    </form>
  );
}
