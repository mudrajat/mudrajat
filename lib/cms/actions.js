"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clientIp,
  countUsers,
  createSession,
  destroyAllUserSessions,
  destroySession,
  dummyVerifyPassword,
  hashPassword,
  isValidEmail,
  normaliseEmail,
  rateLimit,
  requireUser,
  resetRateLimit,
  rotateSession,
  sha256,
  validatePassword,
  verifyPassword,
} from "../auth";
import {
  constantTimeEqual,
  isHostedProduction,
  isPlainObject,
  isPositiveInt,
  safeAdminRedirect,
  sanitiseUiOverrides,
  sanitizeText,
  stripDangerousKeys,
  UserFacingError,
} from "../security";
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

const RESERVED_PAGE_SLUGS = new Set([
  "admin",
  "api",
  "search",
  "_next",
  "project",
  "article",
  "missing",
  "uploads",
  "assets",
]);
const ALLOWED_KV_KEYS = new Set(["settings", "menus", "ui"]);
const MIN_SETUP_TOKEN_LENGTH = 16;

function refreshSite() {
  revalidatePath("/", "layout");
}

function safeActionError(error, fallback) {
  if (error instanceof UserFacingError) return error.message;
  console.error("Action error:", error);
  return fallback;
}

// ---------------- Authentication ----------------

export async function setupAdminAction(_prev, formData) {
  const ip = await clientIp();
  const ok = await rateLimit(`setup:${ip}`, 5, 15 * 60_000);
  if (!ok) {
    return { error: "تم تجاوز عدد محاولات الإعداد. يرجى المحاولة بعد 15 دقيقة." };
  }

  const existing = await countUsers();
  if (existing > 0) return { error: "تم إعداد حساب المدير مسبقًا. استخدم صفحة تسجيل الدخول." };

  const requiredToken = (process.env.ADMIN_SETUP_TOKEN || "").trim();
  if (isHostedProduction() && requiredToken.length < MIN_SETUP_TOKEN_LENGTH) {
    return {
      error: `يجب ضبط متغير البيئة ADMIN_SETUP_TOKEN (بطول ${MIN_SETUP_TOKEN_LENGTH} حرفًا على الأقل) في إعدادات الاستضافة قبل إنشاء حساب المدير الأول.`,
    };
  }
  if (requiredToken) {
    const provided = String(formData.get("setupToken") || "").trim();
    if (!provided || !constantTimeEqual(provided, requiredToken)) {
      return { error: "رمز الإعداد الأولي (ADMIN_SETUP_TOKEN) غير صحيح." };
    }
  }

  const name = sanitizeText(formData.get("name"), { maxLength: 120 });
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") || "");
  const confirm = String(formData.get("confirm") || "");

  if (!name || name.length < 2) return { error: "يرجى إدخال اسم المدير." };
  if (!isValidEmail(email)) return { error: "يرجى إدخال بريد إلكتروني صحيح." };
  const passErr = validatePassword(password, email);
  if (passErr) return { error: passErr };
  if (password !== confirm) return { error: "كلمتا المرور غير متطابقتين." };

  const hash = await hashPassword(password);
  const now = Date.now();
  // Atomic conditional insert prevents TOCTOU race conditions during initial setup.
  const result = await query(
    `INSERT INTO users (email, name, role, password_hash, active, created_at)
     SELECT ?, ?, 'admin', ?, 1, ?
     WHERE NOT EXISTS (SELECT 1 FROM users)`,
    [email, name, hash, now]
  );
  if (result.rowsAffected !== 1) {
    return { error: "تم إعداد حساب المدير مسبقًا. استخدم صفحة تسجيل الدخول." };
  }

  const created = await query("SELECT id FROM users WHERE email = ?", [email]);
  const createdId = Number(created.rows[0]?.id || result.lastInsertRowid);
  await resetRateLimit(`setup:${ip}`);
  await createSession(createdId);
  redirect("/admin/");
}

export async function loginAction(_prev, formData) {
  const ip = await clientIp();
  const email = normaliseEmail(formData.get("email"));
  const password = String(formData.get("password") || "");
  const nextPath = String(formData.get("next") || "/admin/");

  const ipOk = await rateLimit(`login:ip:${ip}`, 10, 15 * 60_000);
  if (!ipOk) {
    return { error: "تم تجاوز عدد محاولات تسجيل الدخول. يرجى المحاولة بعد 15 دقيقة." };
  }

  if (!isValidEmail(email) || !password || password.length > 200) {
    return { error: "يرجى إدخال البريد الإلكتروني وكلمة المرور." };
  }

  const emailKey = `login:email:${sha256(email)}`;
  const emailOk = await rateLimit(emailKey, 8, 15 * 60_000);
  if (!emailOk) {
    return { error: "تم تجاوز عدد محاولات تسجيل الدخول لهذا الحساب. يرجى المحاولة بعد 15 دقيقة." };
  }

  const result = await query("SELECT id, password_hash, active FROM users WHERE email = ?", [email]);
  const user = result.rows[0];
  if (!user || Number(user.active) !== 1) {
    await dummyVerifyPassword(password);
    return { error: "بيانات الدخول غير صحيحة أو الحساب معطّل." };
  }

  const valid = await verifyPassword(password, user.password_hash);
  if (!valid) return { error: "بيانات الدخول غير صحيحة أو الحساب معطّل." };

  await Promise.all([resetRateLimit(`login:ip:${ip}`), resetRateLimit(emailKey)]);
  await createSession(Number(user.id));

  redirect(safeAdminRedirect(nextPath));
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login/");
}

// ---------------- Key/Value Documents ----------------

export async function saveSettingsAction(settings) {
  const user = await requireUser("admin");
  if (!isPlainObject(settings)) return { error: "بيانات غير صالحة." };
  try {
    await setKV("settings", stripDangerousKeys(settings), user);
    refreshSite();
    return { ok: true };
  } catch (error) {
    return { error: safeActionError(error, "تعذّر حفظ الإعدادات.") };
  }
}

export async function saveMenusAction(menus) {
  const user = await requireUser();
  if (!isPlainObject(menus)) return { error: "بيانات القوائم غير صالحة." };
  try {
    await setKV("menus", stripDangerousKeys(menus), user);
    refreshSite();
    return { ok: true };
  } catch (error) {
    return { error: safeActionError(error, "تعذّر حفظ القوائم.") };
  }
}

export async function saveUiTextsAction(uiOverrides) {
  const user = await requireUser();
  if (!isPlainObject(uiOverrides)) return { error: "بيانات النصوص غير صالحة." };
  try {
    await setKV("ui", sanitiseUiOverrides(uiOverrides), user);
    refreshSite();
    return { ok: true };
  } catch (error) {
    return { error: safeActionError(error, "تعذّر حفظ النصوص.") };
  }
}

// ---------------- Entries (Pages & Collections) ----------------

function validateEntryPayload(collection, slug, data) {
  const def = Object.hasOwn(COLLECTIONS, collection) ? COLLECTIONS[collection] : null;
  if (!def) return "قسم غير معروف.";
  if (!isPlainObject(data)) return "بيانات العنصر غير صالحة.";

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

export async function saveEntryAction({ id, collection, slug, data, published = true } = {}) {
  const user = await requireUser();
  const numId = id != null && id !== "" ? Number(id) : null;
  if (numId !== null && !isPositiveInt(numId)) return { error: "معرّف العنصر غير صالح." };

  let targetSlug = slug;
  let targetPublished = Boolean(published);
  if (numId && collection === "pages") {
    const existing = await getEntry(numId);
    if (existing?.collection === "pages" && existing.slug === "home") {
      // Protect the homepage slug and visibility server-side.
      targetSlug = "home";
      targetPublished = true;
    }
  }

  const check = validateEntryPayload(collection, targetSlug, data);
  if (typeof check === "string") return { error: check };

  try {
    const savedId = await saveEntry(
      { id: numId, collection, slug: check.cleanSlug, data, published: targetPublished },
      user
    );
    refreshSite();
    return { ok: true, id: savedId, slug: check.cleanSlug };
  } catch (error) {
    return { error: safeActionError(error, "تعذّر الحفظ.") };
  }
}

export async function deleteEntryAction(id, collection) {
  const user = await requireUser();
  if (!isPositiveInt(id) || !Object.hasOwn(COLLECTIONS, collection)) {
    return { error: "طلب غير صالح." };
  }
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
  if (!Object.hasOwn(COLLECTIONS, collection) || !Array.isArray(ids) || ids.length === 0 || ids.length > 1000) {
    return { error: "طلب غير صالح." };
  }
  const cleanIds = ids.map(Number);
  if (cleanIds.some((n) => !isPositiveInt(n))) {
    return { error: "معرّفات غير صالحة." };
  }
  await reorderEntries(collection, cleanIds);
  refreshSite();
  return { ok: true };
}

export async function restoreRevisionAction(revisionId) {
  const user = await requireUser();
  if (!isPositiveInt(revisionId)) return { error: "معرّف النسخة غير صالح." };
  const rev = await getRevision(Number(revisionId));
  if (!rev || !rev.data) return { error: "النسخة غير موجودة." };

  try {
    if (rev.entity === "kv") {
      if (!ALLOWED_KV_KEYS.has(rev.entityId)) return { error: "نوع النسخة غير صالح." };
      // Site settings revisions are restricted to administrators.
      if (rev.entityId === "settings" && user.role !== "admin") {
        return { error: "هذه العملية متاحة لمدير النظام فقط." };
      }
      await setKV(rev.entityId, rev.data, user);
    } else if (rev.entity === "entry") {
      const existing = await getEntry(Number(rev.entityId));
      if (!existing) return { error: "العنصر لم يعد موجودًا." };
      const isHome = existing.collection === "pages" && existing.slug === "home";
      const restoredSlug = isHome ? "home" : rev.data.slug ?? existing.slug;
      const restoredPublished = isHome ? true : rev.data.published ?? existing.published;
      const restoredData = isPlainObject(rev.data.data) ? rev.data.data : isPlainObject(rev.data) ? rev.data : {};
      const check = validateEntryPayload(existing.collection, restoredSlug, restoredData);
      if (typeof check === "string") return { error: check };
      await saveEntry(
        {
          id: existing.id,
          collection: existing.collection,
          slug: check.cleanSlug,
          data: restoredData,
          published: Boolean(restoredPublished),
        },
        user
      );
    } else if (rev.entity === "deleted") {
      // Trash restoration lives under admin-only /admin/backup/.
      if (user.role !== "admin") {
        return { error: "هذه العملية متاحة لمدير النظام فقط." };
      }
      const collection = rev.entityId;
      if (!Object.hasOwn(COLLECTIONS, collection)) return { error: "قسم غير معروف." };
      const rawSlug = slugify(rev.data.slug || "");
      const safeSlug = rawSlug ? `${rawSlug}-restored-${Date.now().toString(36).slice(-4)}` : null;
      await saveEntry(
        {
          id: null,
          collection,
          slug: safeSlug,
          data: isPlainObject(rev.data.data) ? rev.data.data : {},
          published: false,
        },
        user
      );
    } else {
      return { error: "نوع النسخة غير معروف." };
    }
    refreshSite();
    return { ok: true };
  } catch (error) {
    return { error: safeActionError(error, "تعذّرت استعادة النسخة.") };
  }
}

// ---------------- Submissions ----------------

export async function markSubmissionReadAction(id, isRead) {
  await requireUser();
  if (!isPositiveInt(id)) return { error: "معرّف غير صالح." };
  await query("UPDATE submissions SET is_read = ? WHERE id = ?", [isRead ? 1 : 0, Number(id)]);
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteSubmissionAction(id) {
  await requireUser();
  if (!isPositiveInt(id)) return { error: "معرّف غير صالح." };
  await query("DELETE FROM submissions WHERE id = ?", [Number(id)]);
  revalidatePath("/admin/submissions");
  revalidatePath("/admin");
  return { ok: true };
}

// ---------------- Users (Admin Only) ----------------

export async function createUserAction({ name, email, password, role } = {}) {
  await requireUser("admin");
  const cleanEmail = normaliseEmail(email);
  const cleanName = sanitizeText(name, { maxLength: 120 });
  const cleanRole = role === "admin" ? "admin" : "editor";

  if (!cleanName || cleanName.length < 2) return { error: "يرجى إدخال الاسم." };
  if (!isValidEmail(cleanEmail)) return { error: "البريد الإلكتروني غير صحيح." };
  const passErr = validatePassword(password, cleanEmail);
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

export async function updateUserAction({ id, name, role, active, password } = {}) {
  const current = await requireUser("admin");
  if (!isPositiveInt(id)) return { error: "معرّف المستخدم غير صالح." };
  const targetId = Number(id);
  const cleanName = sanitizeText(name, { maxLength: 120 });
  const cleanRole = role === "admin" ? "admin" : "editor";
  const cleanActive = Boolean(active);

  if (!cleanName || cleanName.length < 2) return { error: "يرجى إدخال الاسم." };

  if (targetId === current.id && (!cleanActive || cleanRole !== "admin")) {
    return { error: "لا يمكنك تعطيل حسابك أو إزالة صلاحية المدير عن نفسك." };
  }

  const existingRes = await query("SELECT id, email, role, active FROM users WHERE id = ?", [targetId]);
  const existing = existingRes.rows[0];
  if (!existing) return { error: "المستخدم غير موجود." };

  // Ensure at least one active administrator always remains.
  if (existing.role === "admin" && Number(existing.active) === 1 && (!cleanActive || cleanRole !== "admin")) {
    const adminsRes = await query("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND active = 1");
    if (Number(adminsRes.rows[0]?.n || 0) <= 1) {
      return { error: "لا يمكن إزالة أو تعطيل آخر مدير نشط للنظام." };
    }
  }

  const passwordChanged = Boolean(password);
  const roleChanged = existing.role !== cleanRole;

  if (passwordChanged) {
    const passErr = validatePassword(password, existing.email);
    if (passErr) return { error: passErr };
    const hash = await hashPassword(password);
    await query("UPDATE users SET name = ?, role = ?, active = ?, password_hash = ? WHERE id = ?", [
      cleanName,
      cleanRole,
      cleanActive ? 1 : 0,
      hash,
      targetId,
    ]);
  } else {
    await query("UPDATE users SET name = ?, role = ?, active = ? WHERE id = ?", [
      cleanName,
      cleanRole,
      cleanActive ? 1 : 0,
      targetId,
    ]);
  }

  // Revoke existing sessions on deactivation, password reset, or role change.
  if (!cleanActive || passwordChanged || roleChanged) {
    if (targetId === current.id && cleanActive) {
      await rotateSession(current.id);
    } else {
      await destroyAllUserSessions(targetId);
    }
  }
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function deleteUserAction(id) {
  const current = await requireUser("admin");
  if (!isPositiveInt(id)) return { error: "معرّف المستخدم غير صالح." };
  const targetId = Number(id);
  if (targetId === current.id) return { error: "لا يمكنك حذف حسابك الحالي." };

  const targetRes = await query("SELECT role, active FROM users WHERE id = ?", [targetId]);
  const target = targetRes.rows[0];
  if (!target) return { error: "المستخدم غير موجود." };
  if (target.role === "admin" && Number(target.active) === 1) {
    const adminsRes = await query("SELECT COUNT(*) AS n FROM users WHERE role = 'admin' AND active = 1");
    if (Number(adminsRes.rows[0]?.n || 0) <= 1) {
      return { error: "لا يمكن حذف آخر مدير نشط للنظام." };
    }
  }

  await destroyAllUserSessions(targetId);
  await query("DELETE FROM users WHERE id = ?", [targetId]);
  revalidatePath("/admin/users");
  return { ok: true };
}

export async function changeMyPasswordAction({ currentPassword, newPassword } = {}) {
  const current = await requireUser();
  const allowed = await rateLimit(`chpass:${current.id}`, 5, 15 * 60_000);
  if (!allowed) {
    return { error: "تم تجاوز عدد محاولات تغيير كلمة المرور. يرجى المحاولة بعد 15 دقيقة." };
  }

  const result = await query("SELECT password_hash FROM users WHERE id = ?", [current.id]);
  const row = result.rows[0];
  if (!row || !(await verifyPassword(String(currentPassword || ""), row.password_hash))) {
    return { error: "كلمة المرور الحالية غير صحيحة." };
  }
  const passErr = validatePassword(newPassword, current.email);
  if (passErr) return { error: passErr };

  const hash = await hashPassword(newPassword);
  await query("UPDATE users SET password_hash = ? WHERE id = ?", [hash, current.id]);
  await resetRateLimit(`chpass:${current.id}`);
  // Revoke all other active sessions and rotate the current session token.
  await rotateSession(current.id);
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
    return { error: safeActionError(error, "فشل استيراد النسخة الاحتياطية.") };
  }
}
