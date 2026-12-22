# موقع الجمعية الخيرية «الكلمة الطيبة»

موقع الجمعية (عربي/RTL) مع لوحة تحكم إدارية لإدارة المحتوى.

## التقنيات

- **Next.js 15** (App Router) + **React 19** + **TypeScript** (strict)
- **Tailwind CSS 4** وخطوط عربية (Noto Kufi Arabic, Cairo)
- **Prisma 6** + **PostgreSQL** (Supabase)
- **Supabase Storage** (عبر AWS S3 SDK) لرفع الصور والملفات
- **Vercel** للنشر

## المتطلبات

- Node.js 20+
- قاعدة بيانات PostgreSQL
- حساب Supabase (قاعدة بيانات + bucket باسم `uploads`)

## التشغيل محليًا

```bash
npm install
cp .env.example .env   # ثم املأ القيم
npx prisma migrate dev
npm run db:seed        # ينشئ حساب الأدمن من ADMIN_EMAIL / ADMIN_PASSWORD
npm run dev
```

## متغيرات البيئة

انظر `.env.example`. الأهم:

| المتغير | الوصف |
|---|---|
| `DATABASE_URL` | رابط اتصال PostgreSQL |
| `JWT_SECRET` | سر توقيع جلسة الدخول (إلزامي في الإنتاج) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | حساب الأدمن الأولي (seed + مسار دخول احتياطي) |
| `SUPABASE_PROJECT_REF` | معرف مشروع Supabase |
| `ACCESS_KEY_ID` / `SECRET_ACCESS_KEY` | مفاتيح S3 الخاصة بالتخزين |
| `NEXT_PUBLIC_SITE_URL` | رابط الموقع العام (sitemap/robots) |

## السكربتات

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل بيئة التطوير |
| `npm run build` | توليد Prisma ثم بناء الموقع |
| `npm run typecheck` | فحص TypeScript |
| `npm run lint` | ESLint |
| `npm run db:seed` | إنشاء حساب الأدمن |

## البنية

```
src/
  app/
    api/          # مسارات API (محمية بجلسة ADMIN للعمليات الحساسة)
    admin/        # لوحة التحكم (محمية من السيرفر عبر layout)
    components/   # مكوّنات مشتركة
    ...           # الصفحات العامة
  lib/
    auth.ts       # الجلسة/الصلاحيات (JWT + HttpOnly cookie)
    prisma.ts     # نسخة Prisma واحدة
    storage.ts    # رفع/حذف الملفات على Supabase Storage
prisma/
  schema.prisma
  migrations/
  seed.ts
```

## الأمان

- جلسة الدخول محفوظة في كوكي `HttpOnly` وليست في `localStorage`.
- `admin/*` محمي على السيرفر، ومسارات الكتابة في الـ API تتحقق من دور `ADMIN`.
- الرفع مقيد بالنوع والحجم.
- البيانات الشخصية (التطوع/الرسائل) لا تُقرأ إلا من الأدمن.

## النشر

يُنشر على Vercel. تأكد من ضبط كل متغيرات البيئة، وأن ملفات التخزين تُحفظ في Supabase Storage (نظام ملفات Vercel غير قابل للكتابة الدائم).
