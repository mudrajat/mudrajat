"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteSubmissionAction, markSubmissionReadAction } from "../../lib/cms/actions";
import { safeMailto } from "../../lib/utils";

export function SubmissionsManager({ initial = [] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [filter, setFilter] = useState("all"); // all | unread | contact | join
  const [pending, startTransition] = useTransition();

  const visible = items.filter((it) => {
    if (filter === "unread") return !it.read;
    if (filter === "contact") return it.kind === "contact";
    if (filter === "join") return it.kind === "join";
    return true;
  });

  function toggleRead(item) {
    const next = !item.read;
    setItems((prev) => prev.map((x) => (x.id === item.id ? { ...x, read: next } : x)));
    startTransition(async () => {
      await markSubmissionReadAction(item.id, next);
      router.refresh();
    });
  }

  function remove(item) {
    if (!confirm("حذف هذه الرسالة نهائيًا؟")) return;
    setItems((prev) => prev.filter((x) => x.id !== item.id));
    startTransition(async () => {
      await deleteSubmissionAction(item.id);
      router.refresh();
    });
  }

  return (
    <div className="adm-card">
      <div className="adm-tabs">
        {[
          ["all", `الكل (${items.length})`],
          ["unread", `غير مقروء (${items.filter((x) => !x.read).length})`],
          ["contact", "تواصل معنا"],
          ["join", "التطوع والشراكات"],
        ].map(([k, label]) => (
          <button
            key={k}
            type="button"
            className={"adm-tab" + (filter === k ? " is-active" : "")}
            onClick={() => setFilter(k)}
          >
            {label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="adm-help">لا توجد رسائل في هذا القسم حاليًا.</p>
      ) : (
        <div className="adm-list-box">
          {visible.map((item) => (
            <div
              key={item.id}
              className="adm-list-item"
              style={{ borderColor: item.read ? "var(--adm-line)" : "var(--adm-gold-deep)" }}
            >
              <div className="adm-list-item-head" style={{ cursor: "default" }}>
                <div className="adm-list-item-title">
                  {!item.read && <span className="adm-pill gold">جديد</span>}
                  <span className="adm-pill muted">
                    {item.kind === "join" ? "تطوع وشراكات" : "تواصل"}
                  </span>
                  <strong>{item.name}</strong>
                  {safeMailto(item.email) ? (
                    <a href={safeMailto(item.email)} dir="ltr" className="adm-help" style={{ margin: 0 }}>
                      {item.email}
                    </a>
                  ) : (
                    <span dir="ltr" className="adm-help" style={{ margin: 0 }}>
                      {item.email}
                    </span>
                  )}
                </div>
                <div className="adm-list-item-actions">
                  <span className="adm-help" style={{ margin: 0 }} dir="ltr">
                    {new Date(item.createdAt).toLocaleString("ar-YE")}
                  </span>
                  <button
                    type="button"
                    className="adm-btn sm"
                    disabled={pending}
                    onClick={() => toggleRead(item)}
                  >
                    {item.read ? "تحديد كغير مقروء" : "تحديد كمقروء"}
                  </button>
                  <button
                    type="button"
                    className="adm-btn sm danger"
                    disabled={pending}
                    onClick={() => remove(item)}
                  >
                    حذف
                  </button>
                </div>
              </div>
              <div className="adm-list-item-body">
                <p style={{ margin: 0, whiteSpace: "pre-line" }}>{item.message}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
