"use client";
import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createUserAction, deleteUserAction, updateUserAction } from "../../lib/cms/actions";

export function UsersManager({ users: initial = [], currentUserId }) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("editor");
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  function onCreate(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    startTransition(async () => {
      const res = await createUserAction({ name, email, password, role });
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم إنشاء حساب العضو بنجاح.");
        setName("");
        setEmail("");
        setPassword("");
        setRole("editor");
        router.refresh();
      }
    });
  }

  function onSaveEdit(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    startTransition(async () => {
      const res = await updateUserAction(editing);
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم تحديث بيانات الحساب.");
        setEditing(null);
        router.refresh();
      }
    });
  }

  function onDelete(u) {
    if (!confirm(`حذف حساب «${u.name || u.email}» نهائيًا؟`)) return;
    startTransition(async () => {
      const res = await deleteUserAction(u.id);
      if (res?.error) setErr(res.error);
      else router.refresh();
    });
  }

  return (
    <>
      {err && <div className="adm-alert error">{err}</div>}
      {msg && <div className="adm-alert ok">{msg}</div>}

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>إضافة عضو جديد من فريق المؤسسة</h2>
        </div>
        <form onSubmit={onCreate}>
          <div className="adm-grid-2">
            <div className="adm-field">
              <label className="adm-label">الاسم</label>
              <input className="adm-input" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
            <div className="adm-field">
              <label className="adm-label">البريد الإلكتروني</label>
              <input
                type="email"
                dir="ltr"
                className="adm-input"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">كلمة المرور (10 أحرف على الأقل)</label>
              <input
                type="password"
                dir="ltr"
                className="adm-input"
                required
                minLength={10}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="adm-field">
              <label className="adm-label">الصلاحية</label>
              <select className="adm-select" value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="editor">محرّر (تعديل القوائم والصفحات والمحتوى والوسائط)</option>
                <option value="admin">مدير نظام (صلاحية كاملة + الإعدادات + إدارة الفريق)</option>
              </select>
            </div>
          </div>
          <button type="submit" className="adm-btn primary" disabled={pending}>
            {pending ? "جاري الإنشاء..." : "+ إنشاء الحساب"}
          </button>
        </form>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>أعضاء الفريق ({initial.length})</h2>
        </div>
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>البريد</th>
                <th>الدور</th>
                <th>الحالة</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              {initial.map((u) => (
                <tr key={u.id}>
                  <td>
                    <strong>{u.name}</strong> {u.id === currentUserId && <span className="adm-pill gold">أنت</span>}
                  </td>
                  <td dir="ltr">{u.email}</td>
                  <td>{u.role === "admin" ? "مدير نظام" : "محرّر"}</td>
                  <td>
                    <span className={"adm-pill " + (u.active ? "ok" : "danger")}>
                      {u.active ? "نشط" : "معطّل"}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button
                        type="button"
                        className="adm-btn sm"
                        onClick={() => setEditing({ ...u, password: "" })}
                      >
                        تعديل
                      </button>
                      {u.id !== currentUserId && (
                        <button
                          type="button"
                          className="adm-btn sm danger"
                          disabled={pending}
                          onClick={() => onDelete(u)}
                        >
                          حذف
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editing && (
        <div className="adm-modal-backdrop" onClick={(e) => e.target === e.currentTarget && setEditing(null)}>
          <div className="adm-modal" style={{ maxWidth: 480 }}>
            <div className="adm-modal-head">
              <strong>تعديل حساب: {editing.email}</strong>
              <button type="button" className="adm-btn sm" onClick={() => setEditing(null)}>
                إغلاق
              </button>
            </div>
            <div className="adm-modal-body">
              <form onSubmit={onSaveEdit}>
                <div className="adm-field">
                  <label className="adm-label">الاسم</label>
                  <input
                    className="adm-input"
                    required
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  />
                </div>
                <div className="adm-field">
                  <label className="adm-label">الصلاحية</label>
                  <select
                    className="adm-select"
                    value={editing.role}
                    onChange={(e) => setEditing({ ...editing, role: e.target.value })}
                  >
                    <option value="editor">محرّر</option>
                    <option value="admin">مدير نظام</option>
                  </select>
                </div>
                <div className="adm-field">
                  <label className="adm-check">
                    <input
                      type="checkbox"
                      checked={Boolean(editing.active)}
                      onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
                    />
                    <span>الحساب نشط</span>
                  </label>
                </div>
                <div className="adm-field">
                  <label className="adm-label">كلمة مرور جديدة (اتركه فارغًا لعدم التغيير)</label>
                  <input
                    type="password"
                    dir="ltr"
                    className="adm-input"
                    minLength={10}
                    value={editing.password}
                    onChange={(e) => setEditing({ ...editing, password: e.target.value })}
                  />
                </div>
                <button type="submit" className="adm-btn primary" disabled={pending}>
                  حفظ التعديلات
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
