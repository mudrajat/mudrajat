"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { MENU_FIELDS } from "../../lib/cms/schema";
import { saveMenusAction } from "../../lib/cms/actions";
import { FieldRenderer } from "./FieldRenderer";
import { RevisionsPanel } from "./RevisionsPanel";

const TABS = [
  ["header", "القائمة الرئيسية والمنسدلة"],
  ["footer", "روابط التذييل"],
  ["joinCards", "بطاقات المشاركة في الرئيسية"],
];

export function MenusEditor({ initialMenus, pageLinks = [], revisions = [] }) {
  const router = useRouter();
  const [tab, setTab] = useState("header");
  const [menus, setMenus] = useState(initialMenus || { header: [], footer: [], joinCards: [] });
  const [quickSlug, setQuickSlug] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  function addExistingPage() {
    const found = pageLinks.find((p) => p.href === quickSlug);
    if (!found) return;
    const item = {
      label: found.label,
      labelEn: found.labelEn || found.label,
      href: found.href,
      newTab: false,
      hidden: false,
      ...(tab === "header" ? { children: [] } : {}),
    };
    setMenus((prev) => ({ ...prev, [tab]: [...(prev[tab] || []), item] }));
    setQuickSlug("");
  }

  function onSave(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    startTransition(async () => {
      const res = await saveMenusAction(menus);
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم حفظ القوائم وتحديث الموقع فورًا.");
        router.refresh();
      }
    });
  }

  return (
    <>
      <form onSubmit={onSave}>
        <div className="adm-card">
          <div className="adm-tabs">
            {TABS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                className={"adm-tab" + (tab === key ? " is-active" : "")}
                onClick={() => setTab(key)}
              >
                {label} ({(menus[key] || []).length})
              </button>
            ))}
          </div>

          {err && <div className="adm-alert error">{err}</div>}
          {msg && <div className="adm-alert ok">{msg}</div>}

          <div
            style={{
              display: "flex",
              gap: 8,
              alignItems: "center",
              flexWrap: "wrap",
              marginBottom: 18,
              padding: 12,
              background: "#faf8f3",
              borderRadius: 8,
              border: "1px solid var(--adm-line)",
            }}
          >
            <strong style={{ fontSize: 13 }}>إضافة سريعة من صفحات الموقع:</strong>
            <select
              className="adm-select"
              style={{ maxWidth: 280 }}
              value={quickSlug}
              onChange={(e) => setQuickSlug(e.target.value)}
            >
              <option value="">— اختر صفحة لإضافتها للقائمة —</option>
              {pageLinks.map((p) => (
                <option key={p.href} value={p.href}>
                  {p.label} ({p.href})
                </option>
              ))}
            </select>
            <button type="button" className="adm-btn sm" disabled={!quickSlug} onClick={addExistingPage}>
              + أضف للقائمة الحالية
            </button>
          </div>

          <FieldRenderer
            field={MENU_FIELDS[tab]}
            data={menus}
            onChange={setMenus}
            pageLinks={pageLinks}
          />
        </div>

        <div className="adm-save-bar">
          <span style={{ fontSize: 13 }}>
            تذكير: يمكنك إضافة روابط فرعية داخل أي عنصر في «القائمة الرئيسية» لتظهر كقائمة منسدلة.
          </span>
          <button type="submit" className="adm-btn primary" disabled={pending}>
            {pending ? "جاري الحفظ..." : "حفظ القوائم"}
          </button>
        </div>
      </form>

      <RevisionsPanel revisions={revisions} />
    </>
  );
}
