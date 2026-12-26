"use client";
import { useEffect, useState } from "react";
import { useLocale } from "./Locale";
import { pick } from "../content/i18n";
import { safeSrc, youtubeEmbed, youtubeThumb } from "../lib/utils";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5.14v13.72a1 1 0 0 0 1.53.85l10.86-6.86a1 1 0 0 0 0-1.7L9.53 4.29A1 1 0 0 0 8 5.14Z" />
    </svg>
  );
}

export function VideoGallery({ items = [], compact = false }) {
  const { locale, t } = useLocale();
  const [active, setActive] = useState(null);
  const visible = compact ? items.slice(0, 3) : items;

  useEffect(() => {
    if (!active) return;
    function onKey(e) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  if (!visible.length) return null;

  const activeEmbed = active ? youtubeEmbed(active.youtubeUrl || active.videoUrl, true) : null;
  const activePoster = active
    ? safeSrc(active.poster) || youtubeThumb(active.youtubeUrl || active.videoUrl)
    : null;

  return (
    <>
      <div className={"video-grid" + (compact ? " is-compact" : "")}>
        {visible.map((video) => {
          const title = pick(video, "title", locale);
          const category = pick(video, "category", locale);
          const summary = pick(video, "summary", locale);
          const poster = safeSrc(video.poster) || youtubeThumb(video.youtubeUrl || video.videoUrl);
          return (
            <article className="video-card" key={video.id || video.slug}>
              <button
                type="button"
                className="video-thumb-btn"
                onClick={() => setActive(video)}
                aria-label={`${t.playVideo}: ${title}`}
              >
                {poster ? (
                  <img src={poster} alt={title} loading="lazy" decoding="async" />
                ) : (
                  <div className="video-placeholder" aria-hidden="true" />
                )}
                <span className="video-overlay" aria-hidden="true" />
                <span className="video-play-badge" aria-hidden="true">
                  <PlayIcon />
                </span>
                {video.duration && <span className="video-duration">{video.duration}</span>}
              </button>
              <div className="video-card-body">
                {category && <span className="video-cat">{category}</span>}
                <h3>
                  <button type="button" className="video-title-btn" onClick={() => setActive(video)}>
                    {title}
                  </button>
                </h3>
                {summary && <p>{summary}</p>}
              </div>
            </article>
          );
        })}
      </div>

      {active && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={pick(active, "title", locale)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActive(null);
          }}
        >
          <div className="media-modal video-modal">
            <div className="media-modal-head">
              <div>
                <span className="video-cat">{pick(active, "category", locale)}</span>
                <h3>{pick(active, "title", locale)}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label={t.closeModal}
                onClick={() => setActive(null)}
              >
                ✕
              </button>
            </div>

            <div className="video-stage">
              {activeEmbed ? (
                <iframe
                  src={activeEmbed}
                  title={pick(active, "title", locale)}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              ) : (
                <div className="video-preview-frame">
                  {activePoster && <img src={activePoster} alt={pick(active, "title", locale)} />}
                  <div className="video-preview-caption">
                    <span className="video-play-pill">
                      <PlayIcon />
                      <span>{active.duration || "YouTube"}</span>
                    </span>
                    <p>{t.videoPendingNote}</p>
                  </div>
                </div>
              )}
            </div>

            <p className="media-modal-desc">{pick(active, "summary", locale)}</p>
          </div>
        </div>
      )}
    </>
  );
}

export function PhotoGallery({ items = [], compact = false }) {
  const { locale, dir, t } = useLocale();
  const [filter, setFilter] = useState("all");
  const [activeIndex, setActiveIndex] = useState(-1);

  const categories = [];
  const seen = new Set();
  for (const item of items) {
    if (item.category && !seen.has(item.category)) {
      seen.add(item.category);
      categories.push({
        key: item.category,
        label: pick(item, "categoryLabel", locale) || item.category,
      });
    }
  }

  const filtered = filter === "all" ? items : items.filter((item) => item.category === filter);
  const visible = compact ? filtered.slice(0, 6) : filtered;
  const activeItem = activeIndex >= 0 ? visible[activeIndex] : null;

  useEffect(() => {
    if (activeIndex < 0) return;
    function onKey(e) {
      if (e.key === "Escape") setActiveIndex(-1);
      if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
        e.preventDefault();
        const step = (dir === "rtl" ? e.key === "ArrowLeft" : e.key === "ArrowRight") ? 1 : -1;
        setActiveIndex((prev) => (prev + step + visible.length) % visible.length);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIndex, dir, visible.length]);

  if (!items.length) return null;

  return (
    <>
      {categories.length > 1 && (
        <div className="filters gallery-filters" role="group" aria-label={t.allGallery}>
          <button
            type="button"
            className={filter === "all" ? "on" : ""}
            aria-pressed={filter === "all"}
            onClick={() => {
              setFilter("all");
              setActiveIndex(-1);
            }}
          >
            {t.galleryAll}
          </button>
          {categories.map((cat) => (
            <button
              type="button"
              key={cat.key}
              className={filter === cat.key ? "on" : ""}
              aria-pressed={filter === cat.key}
              onClick={() => {
                setFilter(cat.key);
                setActiveIndex(-1);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      )}

      <div className="gallery-grid">
        {visible.map((item, idx) => {
          const title = pick(item, "title", locale);
          const catLabel = pick(item, "categoryLabel", locale);
          const itemImg = safeSrc(item.image);
          return (
            <button
              type="button"
              key={item.id || item.slug || idx}
              className={"gallery-tile" + (idx === 0 && !compact ? " is-featured" : "")}
              onClick={() => setActiveIndex(idx)}
              aria-label={title}
            >
              {itemImg && <img src={itemImg} alt={title} loading="lazy" decoding="async" />}
              <span className="gallery-tile-meta">
                {catLabel && <small>{catLabel}</small>}
                <strong>{title}</strong>
              </span>
            </button>
          );
        })}
      </div>

      {activeItem && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={pick(activeItem, "title", locale)}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(-1);
          }}
        >
          <div className="media-modal lightbox-modal">
            <div className="media-modal-head">
              <div>
                <span className="video-cat">
                  {pick(activeItem, "categoryLabel", locale)} · {activeIndex + 1} / {visible.length}
                </span>
                <h3>{pick(activeItem, "title", locale)}</h3>
              </div>
              <button
                type="button"
                className="modal-close"
                aria-label={t.closeModal}
                onClick={() => setActiveIndex(-1)}
              >
                ✕
              </button>
            </div>

            <div className="lightbox-stage">
              {safeSrc(activeItem.image) && (
                <img src={safeSrc(activeItem.image)} alt={pick(activeItem, "title", locale)} />
              )}
              {visible.length > 1 && (
                <div className="lightbox-nav">
                  <button
                    type="button"
                    className="lightbox-btn"
                    aria-label={t.previousImage}
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + visible.length) % visible.length)
                    }
                  >
                    {dir === "rtl" ? "›" : "‹"}
                  </button>
                  <button
                    type="button"
                    className="lightbox-btn"
                    aria-label={t.nextImage}
                    onClick={() => setActiveIndex((prev) => (prev + 1) % visible.length)}
                  >
                    {dir === "rtl" ? "‹" : "›"}
                  </button>
                </div>
              )}
            </div>

            <p className="media-modal-desc">{pick(activeItem, "caption", locale)}</p>
          </div>
        </div>
      )}
    </>
  );
}
