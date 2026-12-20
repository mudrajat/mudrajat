"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { restoreRevisionAction } from "../../lib/cms/actions";

export function RevisionsPanel({ revisions = [] }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [msg, setMsg] = useState("");

  if (!revisions.length) return null;

  function onRestore(id) {
    if (!confirm("هل تريد استعادة هذه النسخة السابقة؟ (سيتم حفظ النسخة الحالية أيضًا في السجل)")) return;
    startTransition(async () => {
      const res = await restoreRevisionAction(id);
      if (res?.error) setMsg(res.error);
      else {
        setMsg("تمت استعادة النسخة بنجاح.");
        router.refresh();
      }
    });
  }

  return (
    <div className="adm-card">
      <div className="adm-card-head">
        <h3>سجل التعديلات السابقة ({revisions.length})</h3>
      </div>
      {msg && <div className="adm-alert info">{msg}</div>}
      <div className="adm-table-wrap">
        <table className="adm-table">
          <thead>
            <tr>
              <th>التاريخ</th>
              <th>المستخدم</th>
              <th>إجراء</th>
            </tr>
          </thead>
          <tbody>
            {revisions.map((rev) => (
              <tr key={rev.id}>
                <td dir="ltr">{new Date(rev.createdAt).toLocaleString("ar-YE")}</td>
                <td>{rev.userName || "—"}</td>
                <td>
                  <button
                    type="button"
                    className="adm-btn sm"
                    disabled={pending}
                    onClick={() => onRestore(rev.id)}
                  >
                    استعادة
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
