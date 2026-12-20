"use client";
import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteEntryAction, reorderEntriesAction } from "../../lib/cms/actions";

export function EntryListClient({ collection, entries: initial, basePath, previewPrefix = "" }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) => {
      const hay = [item.slug, item.data?.title, item.data?.titleEn, item.data?.category, item.data?.group]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }, [items, search]);

  function move(index, dir) {
    if (search.trim()) return;
    const target = index + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    setItems(next);
    startTransition(async () => {
      const res = await reorderEntriesAction(
        collection,
        next.map((i) => i.id)
      );
      if (res?.error) setError(res.error);
      else router.refresh();
    });
  }

  function remove(item) {
    if (!confirm(`هل أنت متأكد من حذف «${item.data?.title || item.slug}»؟ (يمكن استعادته من سلة المحذوفات)`)) {
      return;
    }
    setError("");
    startTransition(async () => {
      const res = await deleteEntryAction(item.id, collection);
      if (res?.error) {
        setError(res.error);
      } else {
        setItems((prev) => prev.filter((x) => x.id !== item.id));
        router.refresh();
      }
    });
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <input
          type="search"
          className="adm-input"
          style={{ maxWidth: 320 }}
          placeholder="ابحث بالعنوان أو المعرّف..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <a href={`${basePath}new/`} className="adm-btn primary">
          + إضافة جديد
        </a>
      </div>

      {error && <div className="adm-alert error">{error}</div>}

      {filtered.length === 0 ? (
        <p className="adm-help">لا توجد عناصر مطابقة.</p>
      ) : (
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th style={{ width: 78 }}>الترتيب</th>
                <th>العنوان (عربي / إنجليزي)</th>
                <th>المعرّف / التصنيف</th>
                <th>الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((item, idx) => {
                const previewUrl =
                  collection === "pages"
                    ? item.slug === "home"
                      ? "/"
                      : `/${item.slug}/`
                    : previewPrefix && item.slug
                    ? `${previewPrefix}${item.slug}/`
                    : "";
                return (
                  <tr key={item.id}>
                    <td>
                      <div style={{ display: "flex", gap: 4 }}>
                        <button
                          type="button"
                          className="adm-btn sm"
                          disabled={pending || Boolean(search.trim()) || idx === 0}
                          onClick={() => move(idx, -1)}
                        >
                          ↑
                        </button>
                        <button
                          type="button"
                          className="adm-btn sm"
                          disabled={pending || Boolean(search.trim()) || idx === items.length - 1}
                          onClick={() => move(idx, 1)}
                        >
                          ↓
                        </button>
                      </div>
                    </td>
                    <td>
                      <strong>{item.data?.title || "(بدون عنوان)"}</strong>
                      {item.data?.titleEn && (
                        <div className="adm-help" dir="ltr" style={{ textAlign: "end" }}>
                          {item.data.titleEn}
                        </div>
                      )}
                    </td>
                    <td>
                      {item.slug && <code dir="ltr">{item.slug}</code>}
                      {(item.data?.category || item.data?.group || item.data?.template) && (
                        <div style={{ marginTop: 4 }}>
                          <span className="adm-pill muted">
                            {item.data.category || item.data.group || item.data.template}
                          </span>
                        </div>
                      )}
                    </td>
                    <td>
                      <span className={"adm-pill " + (item.published ? "ok" : "muted")}>
                        {item.published ? "منشور" : "مسودة"}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        <a href={`${basePath}${item.id}/`} className="adm-btn sm primary">
                          تعديل
                        </a>
                        {previewUrl && (
                          <a
                            href={previewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="adm-btn sm"
                          >
                            عرض ↗
                          </a>
                        )}
                        {!(collection === "pages" && item.slug === "home") && (
                          <button
                            type="button"
                            className="adm-btn sm danger"
                            disabled={pending}
                            onClick={() => remove(item)}
                          >
                            حذف
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
