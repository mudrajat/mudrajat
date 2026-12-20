# موقع مؤسسة مُدرّجات للتنمية (Mudrajat Foundation) — نظام إدارة محتوى ديناميكي بالكامل

واجهة عربية وإنجليزية (`RTL` / `LTR`) مبنية بـ **Next.js 16 (App Router)** و **React 19**، مع **لوحة تحكم مدمجة بالكامل على المسار `/admin/`** تتيح لفريق المؤسسة إدارة جميع نواحي الموقع دون كتابة أي كود، ودون الاعتماد على أي منصة مدفوعة.

---

## التشغيل محليًا (بدون أي حسابات خارجية)

يتطلب Node.js 20.9 أو أحدث:

```sh
npm ci
npm run dev
```

1. افتح الموقع على: `http://localhost:3000`
   - يتم إنشاء قاعدة بيانات SQLite محلية تلقائيًا في `data/mudrajat.db` وترحيل كل المحتوى والقوائم الأولية تلقائيًا عند أول تشغيل.
2. افتح لوحة التحكم على: `http://localhost:3000/admin/`
   - في أول تشغيل ستظهر لك شاشة **إنشاء حساب مدير النظام الأول** (`/admin/setup/`).
   - بعد إنشاء الحساب، يمكنك الدخول مباشرة وإضافة بقية أعضاء فريق المؤسسة من قسم «فريق العمل والصلاحيات».
3. أثناء التشغيل المحلي، تُحفظ الصور وملفات PDF المرفوعة تلقائيًا في `public/uploads/`.

---

## النشر المجاني 100% على Vercel (أو Cloudflare)

### 1. قاعدة البيانات المجانية — Turso (LibSQL / SQLite)
1. أنشئ حسابًا مجانيًا (بدون بطاقة بنكية) على [turso.tech](https://turso.tech) وأنشئ قاعدة بيانات باسم `mudrajat`.
2. احصل على `DATABASE_URL` (يبدأ بـ `libsql://...`) و`DATABASE_AUTH_TOKEN`.

### 2. تخزين الصور والملفات المجاني (اختر واحدًا فقط)
- **الخيار أ — Cloudinary Free (موصى به — بدون بطاقة بنكية، ~25GB مجانًا):**
  1. أنشئ حسابًا مجانيًا على [cloudinary.com](https://cloudinary.com).
  2. انسخ `Cloud Name` و`API Key` و`API Secret` إلى متغيرات البيئة (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`).
- **الخيار ب — Vercel Blob (داخل حساب Vercel مباشرة):**
  1. من لوحة مشروعك في Vercel ← تبويب **Storage** ← أنشئ **Blob Store** واربطه بالمشروع.
  2. سيُضاف متغير `BLOB_READ_WRITE_TOKEN` تلقائيًا.

### 3. متغيرات البيئة في Vercel (Environment Variables)
أضف المتغيرات التالية في إعدادات المشروع على Vercel (انظر [.env.example](.env.example)):

| المتغير | المطلوب | الوصف |
| --- | --- | --- |
| `DATABASE_URL` | **مطلوب** | رابط قاعدة Turso (`libsql://...`) |
| `DATABASE_AUTH_TOKEN` | **مطلوب** | رمز الوصول لقاعدة Turso |
| `ADMIN_SETUP_TOKEN` | **موصى به بشدة** | كلمة سر مؤقتة لحماية شاشة `/admin/setup/` عند إنشاء أول حساب مدير على الإنترنت |
| `CLOUDINARY_CLOUD_NAME` / `API_KEY` / `API_SECRET` | اختياري (خيار أ للوسائط) | مفاتيح Cloudinary Free لرفع الصور وملفات PDF |
| `BLOB_READ_WRITE_TOKEN` | اختياري (خيار ب للوسائط) | رمز Vercel Blob (يُضاف تلقائيًا عند ربط Blob Store) |

### 4. أول تشغيل بعد النشر
1. بعد اكتمال النشر على Vercel، افتح `https://your-domain.com/admin/setup/`.
2. أدخل رمز `ADMIN_SETUP_TOKEN` وأنشئ حساب المدير الأول.
3. تُغلق شاشة الإعداد تلقائيًا فور إنشاء أول مدير، ويصبح الدخول عبر `/admin/login/` لفريق المؤسسة فقط.

---

## البناء للإنتاج

```sh
npm run build
npm start
```
