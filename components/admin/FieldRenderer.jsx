"use client";
import { useState } from "react";
import { MediaPicker } from "./MediaPicker";
import { youtubeId, youtubeThumb } from "../../lib/utils";

function checkShowIf(field, parentData) {
  if (!field.showIf) return true;
  const val = parentData?.[field.showIf.field] ?? "text";
  if (field.showIf.in) return field.showIf.in.includes(val);
  if (field.showIf.notIn) return !field.showIf.notIn.includes(val);
  return true;
}

function defaultForFields(fields) {
  const obj = {};
  for (const f of fields || []) {
    if (f.default !== undefined) obj[f.name] = f.default;
    else if (f.type === "list") obj[f.name] = [];
    else if (f.type === "checkbox") obj[f.name] = false;
    else obj[f.name] = "";
    if (f.i18n) obj[f.name + "En"] = "";
  }
  return obj;
}

export function FieldRenderer({ field, data, onChange, categoryOptions = {}, pageLinks = [] }) {
  if (!checkShowIf(field, data)) return null;

  const val = data?.[field.name];
  const valEn = data?.[field.name + "En"];

  function setField(key, next) {
    onChange({ ...data, [key]: next });
  }

  if (field.type === "list") {
    return (
      <ListField
        field={field}
        items={Array.isArray(val) ? val : []}
        onChange={(next) => setField(field.name, next)}
        categoryOptions={categoryOptions}
        pageLinks={pageLinks}
      />
    );
  }

  if (field.type === "checkbox") {
    return (
      <div className="adm-field">
        <label className="adm-check">
          <input
            type="checkbox"
            checked={Boolean(val)}
            onChange={(e) => setField(field.name, e.target.checked)}
          />
          <span>{field.label}</span>
        </label>
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  if (field.i18n) {
    const isArea = field.type === "textarea";
    return (
      <div className="adm-field">
        <div className="adm-i18n-grid">
          <div>
            <label className="adm-label">
              {field.label}
              <span className="adm-lang-tag">AR</span>
            </label>
            {isArea ? (
              <textarea
                className="adm-textarea"
                rows={field.rows || 3}
                value={val || ""}
                required={field.required}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            ) : (
              <input
                type="text"
                className="adm-input"
                value={val || ""}
                required={field.required}
                onChange={(e) => setField(field.name, e.target.value)}
              />
            )}
          </div>
          <div>
            <label className="adm-label">
              {field.label}
              <span className="adm-lang-tag">EN</span>
            </label>
            {isArea ? (
              <textarea
                dir="ltr"
                className="adm-textarea"
                rows={field.rows || 3}
                value={valEn || ""}
                onChange={(e) => setField(field.name + "En", e.target.value)}
              />
            ) : (
              <input
                type="text"
                dir="ltr"
                className="adm-input"
                value={valEn || ""}
                onChange={(e) => setField(field.name + "En", e.target.value)}
              />
            )}
          </div>
        </div>
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  if (field.type === "select") {
    const options = field.optionsFrom
      ? (categoryOptions[field.optionsFrom] || []).map((c) => [c.key, c.title])
      : field.options || [];
    return (
      <div className="adm-field">
        <label className="adm-label">{field.label}</label>
        <select
          className="adm-select"
          value={val ?? field.default ?? ""}
          onChange={(e) => setField(field.name, e.target.value)}
        >
          {field.optionsFrom && <option value="">— اختر تصنيفًا —</option>}
          {options.map(([optVal, optLabel]) => (
            <option key={optVal} value={optVal}>
              {optLabel}
            </option>
          ))}
        </select>
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  if (field.type === "image" || field.type === "file") {
    return (
      <div className="adm-field">
        <label className="adm-label">{field.label}</label>
        <MediaPicker
          value={val || ""}
          accept={field.type === "image" ? "image" : "file"}
          label={field.type === "image" ? "اختر / ارفع صورة" : "اختر / ارفع ملف"}
          onChange={(url) => setField(field.name, url)}
        />
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  if (field.type === "youtube") {
    const ytId = youtubeId(val || "");
    const thumb = youtubeThumb(val || "");
    const invalid = Boolean(val && String(val).trim() && !ytId);
    return (
      <div className="adm-field">
        <label className="adm-label">{field.label}</label>
        <input
          type="url"
          dir="ltr"
          className="adm-input"
          placeholder="https://www.youtube.com/watch?v=..."
          value={val || ""}
          onChange={(e) => setField(field.name, e.target.value)}
        />
        {invalid && (
          <p className="adm-help" style={{ color: "#b91c1c", fontWeight: 700 }}>
            الرابط غير صحيح — يرجى لصق رابط يوتيوب صالح (youtube.com أو youtu.be).
          </p>
        )}
        {ytId && thumb && (
          <div className="adm-yt-preview">
            <img src={thumb} alt="YouTube thumbnail" />
            <div>
              <span className="adm-pill ok">رابط يوتيوب صالح</span>
              <p className="adm-help" style={{ marginTop: 4 }} dir="ltr">
                ID: {ytId}
              </p>
            </div>
          </div>
        )}
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  if (field.type === "url") {
    const datalistId = `links-${field.name}`;
    return (
      <div className="adm-field">
        <label className="adm-label">{field.label}</label>
        <input
          type="text"
          dir="ltr"
          className="adm-input"
          list={pageLinks.length ? datalistId : undefined}
          placeholder="/about/ أو https://..."
          value={val || ""}
          onChange={(e) => setField(field.name, e.target.value)}
        />
        {pageLinks.length > 0 && (
          <datalist id={datalistId}>
            {pageLinks.map((pl) => (
              <option key={pl.href} value={pl.href}>
                {pl.label}
              </option>
            ))}
          </datalist>
        )}
        {field.help && <p className="adm-help">{field.help}</p>}
      </div>
    );
  }

  return (
    <div className="adm-field">
      <label className="adm-label">{field.label}</label>
      {field.type === "textarea" ? (
        <textarea
          className="adm-textarea"
          rows={field.rows || 3}
          value={val || ""}
          onChange={(e) => setField(field.name, e.target.value)}
        />
      ) : (
        <input
          type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
          dir={field.name === "key" || field.name === "contactEmail" || field.name === "contactPhone" ? "ltr" : undefined}
          className="adm-input"
          value={val ?? ""}
          onChange={(e) => setField(field.name, field.type === "number" ? Number(e.target.value) : e.target.value)}
        />
      )}
      {field.help && <p className="adm-help">{field.help}</p>}
    </div>
  );
}

function ListField({ field, items, onChange, categoryOptions, pageLinks }) {
  const [openIndex, setOpenIndex] = useState(-1);

  function addItem() {
    const fresh = defaultForFields(field.fields);
    const next = [...items, fresh];
    onChange(next);
    setOpenIndex(next.length - 1);
  }

  function updateItem(idx, nextItem) {
    const next = items.map((it, i) => (i === idx ? nextItem : it));
    onChange(next);
  }

  function moveItem(idx, dir) {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[idx], next[target]] = [next[target], next[idx]];
    onChange(next);
    if (openIndex === idx) setOpenIndex(target);
    else if (openIndex === target) setOpenIndex(idx);
  }

  function duplicateItem(idx) {
    const clone = JSON.parse(JSON.stringify(items[idx]));
    if (clone.key) clone.key = clone.key + "-copy";
    const next = [...items.slice(0, idx + 1), clone, ...items.slice(idx + 1)];
    onChange(next);
    setOpenIndex(idx + 1);
  }

  function removeItem(idx) {
    const next = items.filter((_, i) => i !== idx);
    onChange(next);
    if (openIndex === idx) setOpenIndex(-1);
    else if (openIndex > idx) setOpenIndex(openIndex - 1);
  }

  return (
    <div className="adm-field">
      <div className="adm-card-head" style={{ marginBottom: 10 }}>
        <label className="adm-label" style={{ margin: 0 }}>
          {field.label} ({items.length})
        </label>
        <button type="button" className="adm-btn sm primary" onClick={addItem}>
          + إضافة عنصر
        </button>
      </div>

      {items.length === 0 ? (
        <p className="adm-help">لا توجد عناصر بعد. اضغط «+ إضافة عنصر».</p>
      ) : (
        <div className="adm-list-box">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const summary =
              (field.itemLabel && item?.[field.itemLabel]) ||
              item?.title ||
              item?.label ||
              item?.key ||
              `عنصر #${idx + 1}`;
            const subCount = Array.isArray(item?.children) ? item.children.length : 0;

            return (
              <div className="adm-list-item" key={idx}>
                <div className="adm-list-item-head" onClick={() => setOpenIndex(isOpen ? -1 : idx)}>
                  <div className="adm-list-item-title">
                    <span className="adm-pill muted">{idx + 1}</span>
                    <span>{String(summary).split("\n")[0]}</span>
                    {item?.type && <span className="adm-pill gold">{item.type}</span>}
                    {subCount > 0 && <span className="adm-pill ok">{subCount} فرعي</span>}
                    {item?.hidden && <span className="adm-pill danger">مخفي</span>}
                  </div>
                  <div className="adm-list-item-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      type="button"
                      className="adm-btn sm"
                      disabled={idx === 0}
                      title="للأعلى"
                      onClick={() => moveItem(idx, -1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="adm-btn sm"
                      disabled={idx === items.length - 1}
                      title="للأسفل"
                      onClick={() => moveItem(idx, 1)}
                    >
                      ↓
                    </button>
                    <button
                      type="button"
                      className="adm-btn sm"
                      title="تكرار"
                      onClick={() => duplicateItem(idx)}
                    >
                      نسخ
                    </button>
                    <button
                      type="button"
                      className="adm-btn sm danger"
                      title="حذف"
                      onClick={() => removeItem(idx)}
                    >
                      حذف
                    </button>
                  </div>
                </div>
                {isOpen && (
                  <div className="adm-list-item-body">
                    {(field.fields || []).map((subField) => (
                      <FieldRenderer
                        key={subField.name}
                        field={subField}
                        data={item}
                        onChange={(nextItem) => updateItem(idx, nextItem)}
                        categoryOptions={categoryOptions}
                        pageLinks={pageLinks}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
