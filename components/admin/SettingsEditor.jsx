"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { SETTINGS_GROUPS } from "../../lib/cms/schema";
import { saveSettingsAction } from "../../lib/cms/actions";
import { FieldRenderer } from "./FieldRenderer";
import { RevisionsPanel } from "./RevisionsPanel";

export function SettingsEditor({ initialSettings, pageLinks = [], revisions = [] }) {
  const router = useRouter();
  const [tab, setTab] = useState(0);
  const [settings, setSettings] = useState(initialSettings || {});
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  function onSave(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    startTransition(async () => {
      const res = await saveSettingsAction(settings);
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم حفظ إعدادات الموقع وتحديثه فورًا.");
        router.refresh();
      }
    });
  }

  const group = SETTINGS_GROUPS[tab];

  return (
    <>
      <form onSubmit={onSave}>
        <div className="adm-card">
          <div className="adm-tabs">
            {SETTINGS_GROUPS.map((g, i) => (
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

          {group.fields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              data={settings}
              onChange={setSettings}
              pageLinks={pageLinks}
            />
          ))}
        </div>

        <div className="adm-save-bar">
          <span style={{ fontSize: 13 }}>كل التعديلات تشمل العربية والإنجليزية معًا.</span>
          <button type="submit" className="adm-btn primary" disabled={pending}>
            {pending ? "جاري الحفظ..." : "حفظ الإعدادات"}
          </button>
        </div>
      </form>

      <RevisionsPanel revisions={revisions} />
    </>
  );
}
