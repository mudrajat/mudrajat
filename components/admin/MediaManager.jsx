"use client";
import { useState } from "react";
import { uploadMediaFile } from "./uploadClient";
import { safeSrc } from "../../lib/utils";

export function MediaManager({ initialItems = [], config }) {
  const [items, setItems] = useState(initialItems);
  const [uploading, setUploading] = useState(false);
  const [extUrl, setExtUrl] = useState("");
  const [extName, setExtName] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function onUpload(e) {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploading(true);
    setErr("");
    setMsg("");
    try {
      for (const file of files) {
        const uploaded = await uploadMediaFile(file, config);
        setItems((prev) => [
          {
            id: uploaded.id,
            url: uploaded.url,
            name: uploaded.name || file.name,
            mime: uploaded.mime || file.type,
            size: uploaded.size || file.size,
            provider: config.provider,
            createdAt: Date.now(),
          },
          ...prev,
        ]);
      }
      setMsg("تم رفع الملفات بنجاح.");
    } catch (error) {
      setErr(error.message || "فشل الرفع.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function onAddExternal(e) {
    e.preventDefault();
    setErr("");
    setMsg("");
    try {
      const res = await fetch("/api/media/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: extUrl, name: extName || extUrl.split("/").pop(), provider: "external" }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "تعذّر حفظ الرابط.");
      setItems((prev) => [
        { id: json.id, url: json.url, name: extName || json.url, mime: "", size: 0, provider: "external" },
        ...prev,
      ]);
      setExtUrl("");
      setExtName("");
      setMsg("تم حفظ الرابط في المكتبة.");
    } catch (error) {
      setErr(error.message);
    }
  }

  async function onDelete(item) {
    if (!confirm(`حذف «${item.name || item.url}» من المكتبة؟`)) return;
    setErr("");
    const res = await fetch(`/api/media/${item.id}/`, { method: "DELETE" });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== item.id));
    } else {
      setErr("تعذّر حذف الملف.");
    }
  }

  const providerLabel =
    config?.provider === "cloudinary"
      ? "Cloudinary Free (سحابي)"
      : config?.provider === "blob"
      ? "Vercel Blob (سحابي)"
      : config?.provider === "local"
      ? "التخزين المحلي (public/uploads — وضع التطوير)"
      : "غير مهيأ — أضف متغيرات Cloudinary أو Vercel Blob في الاستضافة";

  return (
    <>
      <div className="adm-card">
        <div className="adm-card-head">
          <h2>رفع الصور والمستندات (PDF / Word / Excel)</h2>
          <span className={"adm-pill " + (config?.provider === "none" ? "danger" : "ok")}>
            المزوّد: {providerLabel}
          </span>
        </div>

        <p className="adm-help" style={{ marginBottom: 14 }}>
          ملاحظة: لا يتم رفع ملفات فيديو هنا؛ الفيديوهات تُدار بروابط يوتيوب فقط من قسم «الفيديو (يوتيوب)».
        </p>

        {err && <div className="adm-alert error">{err}</div>}
        {msg && <div className="adm-alert ok">{msg}</div>}

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center", marginBottom: 18 }}>
          <label className="adm-btn primary" style={{ margin: 0 }}>
            {uploading ? "جاري الرفع..." : "+ اختيار ملفات للرفع"}
            <input
              type="file"
              multiple
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
              onChange={onUpload}
              hidden
              disabled={uploading}
            />
          </label>
        </div>

        <form onSubmit={onAddExternal} style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <input
            type="url"
            dir="ltr"
            required
            className="adm-input"
            style={{ flex: "2 1 260px" }}
            placeholder="أو الصق رابطًا مباشرًا لصورة أو ملف PDF..."
            value={extUrl}
            onChange={(e) => setExtUrl(e.target.value)}
          />
          <input
            type="text"
            className="adm-input"
            style={{ flex: "1 1 180px" }}
            placeholder="اسم وصفي (اختياري)"
            value={extName}
            onChange={(e) => setExtName(e.target.value)}
          />
          <button type="submit" className="adm-btn">
            إضافة رابط
          </button>
        </form>
      </div>

      <div className="adm-card">
        <div className="adm-card-head">
          <h2>الملفات المحفوظة ({items.length})</h2>
        </div>

        {items.length === 0 ? (
          <p className="adm-help">لا توجد ملفات مرفوعة بعد.</p>
        ) : (
          <div className="adm-media-grid">
            {items.map((item) => {
              const safeUrl = safeSrc(item.url);
              const isImg =
                Boolean(safeUrl) &&
                (item.mime?.startsWith("image/") || /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(item.url));
              return (
                <div className="adm-media-card" key={item.id}>
                  <div className="adm-media-card-preview">
                    {isImg ? <img src={safeUrl} alt={item.name || ""} /> : <strong>📄 مستند</strong>}
                  </div>
                  <div className="adm-media-card-meta">
                    <span className="adm-media-card-name" title={item.name || item.url}>
                      {item.name || item.url}
                    </span>
                    <span className="adm-help" style={{ margin: 0 }}>
                      {item.provider || "—"} {item.size ? `· ${Math.round(item.size / 1024)} KB` : ""}
                    </span>
                    <div style={{ display: "flex", gap: 6, marginTop: 4 }}>
                      <button
                        type="button"
                        className="adm-btn sm"
                        onClick={() => {
                          navigator.clipboard?.writeText(item.url);
                          setMsg("تم نسخ الرابط.");
                        }}
                      >
                        نسخ الرابط
                      </button>
                      <button type="button" className="adm-btn sm danger" onClick={() => onDelete(item)}>
                        حذف
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
