"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { COLLECTIONS, TEMPLATE_HINTS } from "../../lib/cms/schema";
import { deleteEntryAction, saveEntryAction } from "../../lib/cms/actions";
import { slugify } from "../../lib/utils";
import { FieldRenderer } from "./FieldRenderer";
import { RevisionsPanel } from "./RevisionsPanel";

export function EntryEditorClient({
  collection,
  entry,
  basePath,
  categoryOptions = {},
  pageLinks = [],
  revisions = [],
}) {
  const router = useRouter();
  const def = COLLECTIONS[collection];
  const isNew = !entry;

  const [slug, setSlug] = useState(entry?.slug || "");
  const [published, setPublished] = useState(entry ? Boolean(entry.published) : true);
  const [data, setData] = useState(() => {
    if (entry?.data) return entry.data;
    const init = {};
    for (const f of def.fields) {
      if (f.default !== undefined) init[f.name] = f.default;
      else if (f.type === "list") init[f.name] = [];
    }
    return init;
  });
  const [error, setError] = useState("");
  const [savedMsg, setSavedMsg] = useState("");
  const [pending, startTransition] = useTransition();

  const templateHint = collection === "pages" ? TEMPLATE_HINTS[data.template || "default"] : null;

  function onSubmit(e) {
    e.preventDefault();
    setError("");
    setSavedMsg("");
    startTransition(async () => {
      const res = await saveEntryAction({
        id: entry?.id || null,
        collection,
        slug,
        data,
        published,
      });
      if (res?.error) {
        setError(res.error);
        return;
      }
      setSavedMsg("تم الحفظ وتحديث الموقع فورًا.");
      if (isNew && res?.id) {
        router.push(`${basePath}${res.id}/`);
      } else {
        router.refresh();
      }
    });
  }

  function onDelete() {
    if (!entry) return;
    if (!confirm("هل أنت متأكد من حذف هذا العنصر؟")) return;
    startTransition(async () => {
      const res = await deleteEntryAction(entry.id, collection);
      if (res?.error) setError(res.error);
      else router.push(basePath);
    });
  }

  return (
    <>
      <form onSubmit={onSubmit}>
        <div className="adm-card">
          <div className="adm-card-head">
            <h2>{isNew ? `إضافة ${def.singular} جديد` : `تعديل: ${data.title || slug}`}</h2>
            <a href={basePath} className="adm-btn sm">
              ← العودة للقائمة
            </a>
          </div>

          {error && <div className="adm-alert error">{error}</div>}
          {savedMsg && <div className="adm-alert ok">{savedMsg}</div>}
          {templateHint && <div className="adm-alert info">{templateHint}</div>}

          <div className="adm-grid-2" style={{ marginBottom: 16 }}>
            <div className="adm-field" style={{ marginBottom: 0 }}>
              <label className="adm-label">
                المعرّف في الرابط (Slug) {def.slug === "required" ? "*" : "(اختياري)"}
              </label>
              <div style={{ display: "flex", gap: 6 }}>
                <input
                  type="text"
                  dir="ltr"
                  className="adm-input"
                  value={slug}
                  disabled={collection === "pages" && entry?.slug === "home"}
                  placeholder="example-slug"
                  onChange={(e) => setSlug(e.target.value)}
                />
                {!(collection === "pages" && entry?.slug === "home") && (
                  <button
                    type="button"
                    className="adm-btn sm"
                    style={{ whiteSpace: "nowrap" }}
                    onClick={() => setSlug(slugify(data.titleEn || data.title || ""))}
                  >
                    توليد تلقائي
                  </button>
                )}
              </div>
              <p className="adm-help">
                {def.slugHelp ||
                  (collection === "pages"
                    ? `رابط الصفحة سيكون: /${slug || "your-slug"}/`
                    : "أحرف إنجليزية صغيرة وأرقام وشرطات فقط.")}
              </p>
            </div>

            <div className="adm-field" style={{ marginBottom: 0, display: "flex", alignItems: "center" }}>
              <label className="adm-check">
                <input
                  type="checkbox"
                  checked={published}
                  disabled={collection === "pages" && entry?.slug === "home"}
                  onChange={(e) => setPublished(e.target.checked)}
                />
                <span>منشور ويظهر للزوار على الموقع</span>
              </label>
            </div>
          </div>

          {def.fields.map((field) => (
            <FieldRenderer
              key={field.name}
              field={field}
              data={data}
              onChange={setData}
              categoryOptions={categoryOptions}
              pageLinks={pageLinks}
            />
          ))}
        </div>

        <div className="adm-save-bar">
          <div>
            {!isNew && !(collection === "pages" && entry?.slug === "home") && (
              <button type="button" className="adm-btn sm danger" disabled={pending} onClick={onDelete}>
                حذف
              </button>
            )}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <a href={basePath} className="adm-btn sm">
              إلغاء
            </a>
            <button type="submit" className="adm-btn primary" disabled={pending}>
              {pending ? "جاري الحفظ..." : "حفظ ونشر التغييرات"}
            </button>
          </div>
        </div>
      </form>

      {!isNew && <RevisionsPanel revisions={revisions} />}
    </>
  );
}
