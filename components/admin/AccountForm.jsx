"use client";
import { useState, useTransition } from "react";
import { changeMyPasswordAction } from "../../lib/cms/actions";

export function AccountForm({ user }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");
  const [pending, startTransition] = useTransition();

  function onSubmit(e) {
    e.preventDefault();
    setMsg("");
    setErr("");
    if (newPassword !== confirm) {
      setErr("كلمتا المرور الجديدتان غير متطابقتين.");
      return;
    }
    startTransition(async () => {
      const res = await changeMyPasswordAction({ currentPassword, newPassword });
      if (res?.error) setErr(res.error);
      else {
        setMsg("تم تغيير كلمة المرور بنجاح.");
        setCurrentPassword("");
        setNewPassword("");
        setConfirm("");
      }
    });
  }

  return (
    <div className="adm-card" style={{ maxWidth: 520 }}>
      <div className="adm-card-head">
        <h2>تغيير كلمة المرور ({user.email})</h2>
      </div>
      {err && <div className="adm-alert error">{err}</div>}
      {msg && <div className="adm-alert ok">{msg}</div>}
      <form onSubmit={onSubmit}>
        <div className="adm-field">
          <label className="adm-label">كلمة المرور الحالية</label>
          <input
            type="password"
            dir="ltr"
            required
            className="adm-input"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label className="adm-label">كلمة المرور الجديدة (10 أحرف على الأقل)</label>
          <input
            type="password"
            dir="ltr"
            required
            minLength={10}
            className="adm-input"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div className="adm-field">
          <label className="adm-label">تأكيد كلمة المرور الجديدة</label>
          <input
            type="password"
            dir="ltr"
            required
            minLength={10}
            className="adm-input"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>
        <button type="submit" className="adm-btn primary" disabled={pending}>
          {pending ? "جاري التحديث..." : "تحديث كلمة المرور"}
        </button>
      </form>
    </div>
  );
}
