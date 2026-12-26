"use client";
import { useEffect, useState } from "react";
import { uploadMediaFile } from "./uploadClient";
import { safeHref, safeSrc } from "../../lib/utils";

const BUILTIN_IMAGES = [
  "/assets/community-terraces.jpg",
  "/assets/learning-workshop.jpg",
  "/assets/livelihood-workshop.jpg",
  "/assets/community-dialogue.jpg",
  "/assets/youth-skills.jpg",
  "/assets/terraces-landscape.jpg",
  "/assets/logo.png",
];

export function MediaPicker({ value, onChange, accept = "image", label = "اختر من المكتبة" }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function loadLibrary() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/media/");
      const json = await res.json();
      if (res.ok) {
        setItems(json.items || []);
        setConfig(json.config || null);
      }
    } catch {
      setError("تعذّر تحميل مكتبة الوسائط.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (open) loadLibrary();
  }, [open]);

  async function onFile(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError("");
    try {
      let cfg = config;
      if (!cfg) {
        const res = await fetch("/api/media/");
        const json = await res.json();
        cfg = json.config;
        setConfig(cfg);
      }
      const uploaded = await uploadMediaFile(file, cfg);
      onChange(uploaded.url);
      setOpen(false);
    } catch (err) {
      setError(err.message || "فشل الرفع.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  const isImage = accept === "image";
  const acceptAttr = isImage
    ? "image/jpeg,image/png,image/webp,image/gif,image/avif"
    : ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,image/jpeg,image/png,image/webp,image/gif,image/avif";
  const safePreviewSrc = safeSrc(value);
  const safeFileHref = safeHref(value, "");

  return (
    <div>
      <div className="adm-media-row">
        <input
          type="text"
          dir="ltr"
          className="adm-input"
          value={value || ""}
          placeholder={isImage ? "/assets/... أو https://..." : "رابط الملف أو ارفع PDF"}
          onChange={(e) => onChange(e.target.value)}
        />
        <button type="button" className="adm-btn sm" onClick={() => setOpen(true)} style={{ whiteSpace: "nowrap" }}>
          {label}
        </button>
        {value && (
          <button type="button" className="adm-btn sm danger" onClick={() => onChange("")}>
            مسح
          </button>
        )}
      </div>

      {safePreviewSrc && isImage && (
        <div className="adm-media-thumb">
          <img src={safePreviewSrc} alt="" />
        </div>
      )}
      {safeFileHref && !isImage && (
        <p className="adm-help">
          <a href={safeFileHref} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>
            فتح الملف الحالي ↗
          </a>
        </p>
      )}

      {open && (
        <div
          className="adm-modal-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
        >
          <div className="adm-modal">
            <div className="adm-modal-head">
              <strong>{isImage ? "اختيار أو رفع صورة" : "اختيار أو رفع ملف"}</strong>
              <button type="button" className="adm-btn sm" onClick={() => setOpen(false)}>
                إغلاق
              </button>
            </div>
            <div className="adm-modal-body">
              {error && <div className="adm-alert error">{error}</div>}
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                <label className="adm-btn primary" style={{ margin: 0 }}>
                  {uploading ? "جاري الرفع..." : isImage ? "+ رفع صورة جديدة" : "+ رفع ملف جديد (PDF / مستند)"}
                  <input type="file" accept={acceptAttr} onChange={onFile} hidden disabled={uploading} />
                </label>
                {config && (
                  <span className="adm-help" style={{ margin: 0 }}>
                    المزوّد النشط:{" "}
                    <strong>
                      {config.provider === "cloudinary"
                        ? "Cloudinary"
                        : config.provider === "blob"
                        ? "Vercel Blob"
                        : config.provider === "local"
                        ? "تخزين محلي (تطوير)"
                        : "غير مهيأ (أضف Cloudinary أو Vercel Blob)"}
                    </strong>
                  </span>
                )}
              </div>

              {loading ? (
                <p className="adm-help">جاري التحميل...</p>
              ) : (
                <>
                  {items.length > 0 && (
                    <>
                      <p className="adm-label">الملفات المرفوعة</p>
                      <div className="adm-media-grid" style={{ marginBottom: 20 }}>
                        {items
                          .filter((m) => (isImage ? m.mime?.startsWith("image/") || /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(m.url) : true))
                          .map((m) => {
                            const safeItemSrc = safeSrc(m.url);
                            const imgPreview =
                              Boolean(safeItemSrc) &&
                              (m.mime?.startsWith("image/") || /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(m.url));
                            return (
                              <button
                                key={m.id}
                                type="button"
                                className="adm-media-card"
                                style={{ textAlign: "start", cursor: "pointer", padding: 0 }}
                                onClick={() => {
                                  onChange(m.url);
                                  setOpen(false);
                                }}
                              >
                                <div className="adm-media-card-preview">
                                  {imgPreview ? <img src={safeItemSrc} alt={m.name || ""} /> : <strong>📄 ملف</strong>}
                                </div>
                                <div className="adm-media-card-meta">
                                  <span className="adm-media-card-name">{m.name || m.url}</span>
                                </div>
                              </button>
                            );
                          })}
                      </div>
                    </>
                  )}

                  {isImage && (
                    <>
                      <p className="adm-label">صور الموقع الأساسية (public/assets)</p>
                      <div className="adm-media-grid">
                        {BUILTIN_IMAGES.map((src) => (
                          <button
                            key={src}
                            type="button"
                            className="adm-media-card"
                            style={{ textAlign: "start", cursor: "pointer", padding: 0 }}
                            onClick={() => {
                              onChange(src);
                              setOpen(false);
                            }}
                          >
                            <div className="adm-media-card-preview">
                              <img src={src} alt={src} />
                            </div>
                            <div className="adm-media-card-meta">
                              <span className="adm-media-card-name">{src.split("/").pop()}</span>
                            </div>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
