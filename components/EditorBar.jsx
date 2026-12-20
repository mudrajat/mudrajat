"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Subtle floating shortcut visible only when an editor session hint cookie is set. */
export function EditorBar() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname() || "/";

  useEffect(() => {
    if (typeof document !== "undefined" && document.cookie.split("; ").some((c) => c.startsWith("mj_editor=1"))) {
      setVisible(true);
    }
  }, []);

  if (!visible) return null;

  const segs = pathname.split("/").filter(Boolean);
  let editHref = "/admin/pages/";
  if (segs[0] === "project") editHref = "/admin/collections/projects/";
  else if (segs[0] === "article") editHref = "/admin/collections/articles/";

  return (
    <div className="editor-bar" dir="rtl" aria-label="شريط المحرر">
      <span className="editor-bar-dot" aria-hidden="true" />
      <a href="/admin/" className="editor-bar-link">
        لوحة التحكم
      </a>
      <a href={editHref} className="editor-bar-btn">
        تعديل المحتوى
      </a>
    </div>
  );
}
