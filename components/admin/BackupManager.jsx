"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { importBackupAction, restoreRevisionAction } from "../../lib/cms/actions";
import { COLLECTIONS } from "../../lib/cms/schema";

export function BackupManager({ deletedItems = [] }) {
  const router = useRouter();
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  async function onImportFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!confirm("استيراد نسخة احتياطية سيستبدل جميع الصفحات والقوائم والمحتوى الحالي. هل تريد المتابعة؟")) {
      e.target.value = "";
      return;
    }
    setErr("");
    setMsg("");
    try {
      const text = await file.text();
      const payload = JSON.parse(text);
      startTransition(async () => {
        const res = await importBackupAction(payload);
        if (res?.error) setErr(res.error);
        else {
          setMsg("تم استيراد النسخة الاحتياطية بنجاح وتحديث الموقع.");
          router.refresh();
        }
      });
    } catch {
      setErr("تعذّر قراءة ملف JSON.");
    } finally {
      e.target.value = "";
    }
  }

  function onRestoreDeleted(id) {
    setErr("");
    setMsg("");
    startTransition(async () => {
      const res = await restoreRevisionAction(id);
      if (res?.error) setErr(res.error);
      else {
        setMsg("تمت استعادة العنصر كمسودة في قسمه.");
        router.refresh();
      }
    });
  }

  return (
    <>
      {err && <div className="adm-alert error">{err}</div>}
      {msg && <div className="adm-alert ok">{msg}</div>}

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>تصدير واستيراد النسخة الاحتياطية (JSON)</h2>
        </div>
        <p className="adm-help" style={{ marginBottom: 16 }}>
          احفظ نسخة كاملة من القوائم والصفحات والمحتوى والإعدادات كملف JSON في أي وقت (لا يشمل حسابات المستخدمين أو كلمات المرور).
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href="/api/backup/" className="adm-btn primary">
            ↓ تنزيل نسخة احتياطية كاملة
          </a>
          <label className="adm-btn" style={{ margin: 0 }}>
            {pending ? "جاري الاستيراد..." : "↑ استعادة من ملف JSON"}
            <input type="file" accept="application/json,.json" hidden onChange={onImportFile} disabled={pending} />
          </label>
        </div>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>سلة المحذوفات الأخيرة ({deletedItems.length})</h2>
        </div>
        {deletedItems.length === 0 ? (
          <p className="adm-help">لا توجد عناصر محذوفة.</p>
        ) : (
          <div className="adm-table-wrap">
            <table className="adm-table">
              <thead>
                <tr>
                  <th>القسم</th>
                  <th>العنوان</th>
                  <th>تاريخ الحذف</th>
                  <th>إجراء</th>
                </tr>
              </thead>
              <tbody>
                {deletedItems.map((item) => (
                  <tr key={item.id}>
                    <td>{COLLECTIONS[item.collection]?.label || item.collection}</td>
                    <td>{item.title || item.slug || "—"}</td>
                    <td dir="ltr">{new Date(item.createdAt).toLocaleString("ar-YE")}</td>
                    <td>
                      <button
                        type="button"
                        className="adm-btn sm"
                        disabled={pending}
                        onClick={() => onRestoreDeleted(item.id)}
                      >
                        استعادة كمسودة
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
