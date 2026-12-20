"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { editableUiGroups, ui as defaultUi } from "../../content/i18n";
import { saveUiTextsAction } from "../../lib/cms/actions";

export function TextsEditor({ initialOverrides }) {
  const router = useRouter();
  const [tab, setTab] = useState(0);
  const [overrides, setOverrides] = useState({
    ar: initialOverrides?.ar || {},
    en: initialOverrides?.en || {},
  });
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  function setVal(lang, key, value) {
    setOverrides((prev) => ({
      ...prev,
      [lang]: { ...prev[lang], [key]: value },
    }));
  }

  function onSave(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    startTransition(async () => {
      const res = await saveUiTextsAction(overrides);
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم حفظ نصوص الواجهة وتحديث الموقع فورًا.");
        router.refresh();
      }
    });
  }

  const group = editableUiGroups[tab];

  return (
    <form onSubmit={onSave}>
      <div className="adm-card">
        <div className="adm-alert info">
          اترك أي حقل فارغًا لاستخدام النص الافتراضي الظاهر داخله. يمكنك تخصيص أي زر أو عنوان باللغتين العربية والإنجليزية.
        </div>

        <div className="adm-tabs">
          {editableUiGroups.map((g, i) => (
            <button
              key={g.title}
              type="button"
              className={"adm-tab" + (tab === i ? " is-active" : "")}
              onClick={() => setTab(i)}
            >
              {g.title}
            </button>
          ))}
        </div>

        {err && <div className="adm-alert error">{err}</div>}
        {msg && <div className="adm-alert ok">{msg}</div>}

        {group.keys.map(([key, label]) => (
          <div className="adm-field" key={key}>
            <div className="adm-i18n-grid">
              <div>
                <label className="adm-label">
                  {label}
                  <span className="adm-lang-tag">AR</span>
                </label>
                <input
                  type="text"
                  className="adm-input"
                  placeholder={typeof defaultUi.ar[key] === "string" ? defaultUi.ar[key] : ""}
                  value={overrides.ar[key] ?? ""}
                  onChange={(e) => setVal("ar", key, e.target.value)}
                />
              </div>
              <div>
                <label className="adm-label">
                  {label}
                  <span className="adm-lang-tag">EN</span>
                </label>
                <input
                  type="text"
                  dir="ltr"
                  className="adm-input"
                  placeholder={typeof defaultUi.en[key] === "string" ? defaultUi.en[key] : ""}
                  value={overrides.en[key] ?? ""}
                  onChange={(e) => setVal("en", key, e.target.value)}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="adm-save-bar">
        <button
          type="button"
          className="adm-btn sm"
          onClick={() => {
            if (confirm("هل تريد استعادة جميع النصوص الافتراضية؟")) {
              setOverrides({ ar: {}, en: {} });
            }
          }}
        >
          استعادة الافتراضي
        </button>
        <button type="submit" className="adm-btn primary" disabled={pending}>
          {pending ? "جاري الحفظ..." : "حفظ النصوص"}
        </button>
      </div>
    </form>
  );
}
