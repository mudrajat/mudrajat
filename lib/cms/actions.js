"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clientIp,
  countUsers,
  createSession,
  destroySession,
  hashPassword,
  isValidEmail,
  normaliseEmail,
  rateLimit,
  requireUser,
  resetRateLimit,
  validatePassword,
  verifyPassword,
} from "../auth";
import { query } from "./db";
import {
  deleteEntry,
  getEntry,
  getRevision,
  importAll,
  reorderEntries,
  saveEntry,
  setKV,
} from "./repo";
import { COLLECTIONS } from "./schema";
import { SLUG_RE, slugify, youtubeId } from "../utils";

const RESERVED_PAGE_SLUGS = new Set(["admin", "api", "search", "_next", "project", "article", "missing", "uploads", "assets"]);

function refreshSite() {
  revalidatePath("/", "layout");
}

// ---------------- Authentication ----------------

export async function setupAdminAction(_prev, formData) {
  const existing = await countUsers();
  if (existing > 0) return { error: "تم إعداد حساب المدير مسبقًا. استخدم صفحة تسجيل الدخول." };

  const requiredToken = process.env.ADMIN_SETUP_TOKEN;
  if (requiredToken) {
    const provided = String(formData.get("setupToken") || "").trim();
    if (provided !== requiredToken) {
      return { error: "رمز الإعداد الأولي (ADMIN_SETUP_TOKEN) غير صحيح." };
    }
  }

  const name = String(formData.get("name") || "").trim();
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");

  if (!name || name.length < 2) return { error: "يرجى إدخال اسم المدير." };
  if (!isValidEmail(email)) return { error: "يرجى إدخال بريد إلكتروني صحيح." };
  const passErr = validatePassword(password);
  if (passErr) return { error: passErr };
  if (password !== confirm) return { error: "كلمتا المرور غير متطابقتين." };

  const hash = await hashPassword(password);
  const now = Date.now();
  const result = await query(
    "INSERT INTO users (email, name, role, password_hash, active, created_at) VALUES (?, ?, 'admin', ?, 1, ?)",
    [email, name, hash, now]
  );
  await createSession(Number(result.lastInsertRowid));
  redirect("/admin/");
}

export async function loginAction(_prev, formData) {
  const ip = await clientIp();
  const ok = await rateLimit(`login:${ip}`, 10, 15 * 60_000);
  if (!ok) {
    return { error: "تم تجاوز عدد محاولات تسجيل الدخول. يرجى المحاولة بعد 15 دقيقة." };
  }

  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") || "");
  const nextPath = String(formData.get("next") || "/admin/");

  if (!isValidEmail(email) || !password) {
    return { error: "يرجى إدخال البريد الإلكتروني وكلمة المرور." };
  }

  const result = await query("SELECT id, password_hash, active FROM users WHERE email = ?", [email]);
  const user = result.rows[0];
  if (!user || Number(user.active) !== 1) {
    return { error: "بيانات الدخول غير صحيحة أو الحساب معطّل." };
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) return { error: "بيانات الدخول غير صحيحة أو الحساب معطّل." };

  await resetRateLimit(`login:${ip}`);
  await createSession(Number(user.id));

  const safeNext = nextPath.startsWith("/admin") ? nextPath : "/admin/";
  redirect(safeNext);
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login/");
}

// ---------------- Key/Value Documents ----------------

export async function saveSettingsAction(settings) {
  const user = await requireUser("admin");
  if (!settings || typeof settings !== "object") return { error: "بيانات غير صالحة." };
  await setKV("settings", settings, user);
  refreshSite();
  return { ok: true };
}

export async function saveMenusAction(menus) {
  const user = await requireUser();
  if (!menus || typeof menus !== "object") return { error: "بيانات القوائم غير صالحة." };
  await setKV("menus", menus, user);
  refreshSite();
  return { ok: true };
}

export async function saveUiTextsAction(uiOverrides) {
  const user = await requireUser();
  if (!uiOverrides || typeof uiOverrides !== "object") return { error: "بيانات النصوص غير صالحة." };
  await setKV("ui", { ar: uiOverrides.ar || {}, en: uiOverrides.en || {} }, user);
  refreshSite();
  return { ok: true };
}

// ---------------- Entries (Pages & Collections) ----------------

function validateEntryPayload(collection, slug, data) {
  const def = COLLECTIONS[collection];
  if (!def) return "قسم غير معروف.";

  let cleanSlug = slug ? slugify(slug) : "";
  if (def.slug === "required") {
    if (!cleanSlug) cleanSlug = slugify(data?.titleEn || data?.title || "");
    if (!cleanSlug || !SLUG_RE.test(cleanSlug)) {
      return "يرجى إدخال معرّف (slug) صحيح بالأحرف الإنجليزية الصغيرة والأرقام والشرطات فقط (مثل: new-page).";
    }
    if (collection === "pages" && RESERVED_PAGE_SLUGS.has(cleanSlug)) {
      return `المعرّف "${cleanSlug}" محجوز للنظام. اختر معرّفًا آخر.`;
    }
  } else if (cleanSlug && !SLUG_RE.test(cleanSlug)) {
    return "المعرّف (slug) يجب أن يحتوي على أحرف إنجليزية صغيرة وأرقام وشرطات فقط.";
  }

  if (collection === "videos" && data?.youtubeUrl) {
    if (!youtubeId(data.youtubeUrl)) {
      return "رابط الفيديو يجب أن يكون رابط يوتيوب صحيحًا (مثل https://www.youtube.com/watch?v=...).";
    }
  }

  if (collection === "pages" && Array.isArray(data?.sections)) {
    for (const sec of data.sections) {
      if (sec?.type === "youtube" && sec.videoUrl && !youtubeId(sec.videoUrl)) {
        return `رابط اليوتيوب في القسم "${sec.title || sec.key || ""}" غير صحيح.`;
      }
    }
  }

  return { cleanSlug };
}

export async function saveEntryAction({ id, collection, slug, data, published = true }) {
  const user = await requireUser();
  const check = validateEntryPayload(collection, slug, data);
  if (typeof check === "string") return { error: check };

  try {
    const savedId = await saveEntry(
      { id: id ? Number(id) : null, collection, slug: check.cleanSlug, data, published: Boolean(published) },
      user
    );
    refreshSite();
    return { ok: true, id: savedId, slug: check.cleanSlug };
  } catch (error) {
    return { error: error.message || "تعذّر الحفظ." };
  }
}

export async function deleteEntryAction(id, collection) {
  const user = await requireUser();
  const entry = await getEntry(Number(id));
  if (!entry || entry.collection !== collection) return { error: "العنصر غير موجود." };
  if (collection === "pages" && entry.slug === "home") {
    return { error: "لا يمكن حذف الصفحة الرئيسية." };
  }
  await deleteEntry(Number(id), user);
  refreshSite();
  return { ok: true };
}

export async function reorderEntriesAction(collection, ids) {
  await requireUser();
  if (!COLLECTIONS[collection] || !Array.isArray(ids)) return { error: "طلب غير صالح." };
  await reorderEntries(collection, ids);
  refreshSite();
  return { ok: true };
}

export async function restoreRevisionAction(revisionId) {
  const user = await requireUser();
  const rev = await getRevision(Number(revisionId));
  if (!rev || !rev.data) return { error: "النسخة غير موجودة." };

  if (rev.entity === "kv") {
    await setKV(rev.entityId, rev.data, user);
  } else if (rev.entity === "entry") {
    const existing = await getEntry(Number(rev.entityId));
    if (!existing) return { error: "العنصر لم يعد موجودًا." };
    await saveEntry(
      {
        id: existing.id,
        collection: existing.collection,
        slug: rev.data.slug ?? existing.slug,
        data: rev.data.data || rev.data,
        published: rev.data.published ?? existing.published,
      },
      user
    );
  } else if (rev.entity === "deleted") {
    const slug = rev.data.slug || "";
    const collection = rev.entityId;
    await saveEntry(
      {
        id: null,
        collection,
        slug: slug ? `${slug}-restored-${Date.now().toString(36).slice(-4)}` : null,
        data: rev.data.data || {},
        published: false,
      },
      user
    );
  }
  refreshSite();
  return { ok: true };
}

// ---------------- Submissions ----------------

export async function markSubmissionReadAction(id, isRead) {
  await requireUser();
  await query("UPDATE submissions SET is_read = ? WHERE id = ?", [isRead ? 1 : 0, Number(id)]);
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteSubmissionAction(id) {
  await requireUser();
  await query("DELETE FROM submissions WHERE id = ?", [Number(id)]);
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
  return { ok: true };
}

// ---------------- Users (Admin Only) ----------------

export async function createUserAction({ name, email, password, role }) {
  await requireUser("admin");
  const cleanEmail = normaliseEmail(email);
  const cleanName = String(name || "").trim();
  const cleanRole = role === "admin" ? "admin" : "editor";

  if (!cleanName || cleanName.length < 2) return { error: "يرجى إدخال الاسم." };
  if (!isValidEmail(cleanEmail)) return { error: "البريد الإلكتروني غير صحيح." };
  const passErr = validatePassword(password);
  if (passErr) return { error: passErr };

  const exists = await query("SELECT id FROM users WHERE email = ?", [cleanEmail]);
  if (exists.rows.length) return { error: "هذا البريد مسجل مسبقًا." };

  const hash = await hashPassword(password);
  await query(
    "INSERT INTO users (email, name, role, password_hash, active, created_at) VALUES (?, ?, ?, ?, 1, ?)",
    [cleanEmail, cleanName, cleanRole, hash, Date.now()]
  );
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function updateUserAction({ id, name, role, active, password }) {
  const current = await requireUser("admin");
  const targetId = Number(id);
  const cleanRole = role === "admin" ? "admin" : "editor";

  if (targetId === current.id && (!active || cleanRole !== "admin")) {
    return { error: "لا يمكنك تعطيل حسابك أو إزالة صلاحية المدير عن نفسك." };
  }

  if (password) {
    const passErr = validatePassword(password);
    if (passErr) return { error: passErr };
    const hash = await hashPassword(password);
    await query("UPDATE users SET name = ?, role = ?, active = ?, password_hash = ? WHERE id = ?", [
      String(name || "").trim(),
      cleanRole,
      active ? 1 : 0,
      hash,
      targetId,
    ]);
  } else {
    await query("UPDATE users SET name = ?, role = ?, active = ? WHERE id = ?", [
      String(name || "").trim(),
      cleanRole,
      active ? 1 : 0,
      targetId,
    ]);
  }

  if (!active) {
    await query("DELETE FROM sessions WHERE user_id = ?", [targetId]);
  }
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function deleteUserAction(id) {
  const current = await requireUser("admin");
  const targetId = Number(id);
  if (targetId === current.id) return { error: "لا يمكنك حذف حسابك الحالي." };
  await query("DELETE FROM sessions WHERE user_id = ?", [targetId]);
  await query("DELETE FROM users WHERE id = ?", [targetId]);
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function changeMyPasswordAction({ currentPassword, newPassword }) {
  const current = await requireUser();
  const result = await query("SELECT password_hash FROM users WHERE id = ?", [current.id]);
  const row = result.rows[0];
  if (!row || !(await verifyPassword(currentPassword, row.password_hash))) {
    return { error: "كلمة المرور الحالية غير صحيحة." };
  }
  const passErr = validatePassword(newPassword);
  if (passErr) return { error: passErr };
  const hash = await hashPassword(newPassword);
  await query("UPDATE users SET password_hash = ? WHERE id = ?", [hash, current.id]);
  return { ok: true };
}

// ---------------- Backup Restore (Admin Only) ----------------

export async function importBackupAction(payload) {
  const user = await requireUser("admin");
  try {
    await importAll(payload, user);
    refreshSite();
    return { ok: true };
  } catch (error) {
    return { error: error.message || "فشل استيراد النسخة الاحتياطية." };
  }
}
