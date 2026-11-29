# لوحة تحكم علدقة

لوحة التحكم الإدارية لمنصة حجز الفرق الفنية الشامية (أعراس شامية، دبكات، فرق موسيقية).

## المزايا

- **إدارة الفرق**: عرض الفرق الفنية، تعديل الحالة (نشط/معطل)
- **الباقات والإضافات**: إدارة باقات وإضافات الفرق
- **الوسائط**: إدارة صور وفيديوهات الفرق
- **الحجوزات**: متابعة حجوزات العملاء
- **العملاء**: إدارة حسابات المستخدمين
- **المدفوعات**: متابعة المعاملات المالية
- **الإعدادات**: إدارة الملف الشخصي ومظهر اللوحة

## التقنيات

- **React 19** + **TypeScript** + **Vite 8**
- **Tailwind CSS 4** + **shadcn/ui** (RTL فقط)
- **TanStack Router** للتوجيه
- **TanStack Query** للبيانات
- **TanStack Table** للجداول
- **Zustand** لإدارة الحالة
- **React Hook Form** + **Zod** للنماذج
- **Axios** للاتصال بالـ API

## التثبيت

```bash
npm install
```

## ملف البيئة

انسخ `.env.example` إلى `.env` وعدّل المتغيرات:

```
VITE_API_BASE_URL=http://localhost:8000/api/v1
```

## التشغيل

### بيئة التطوير

```bash
npm run dev
```

الموقع سيعمل على: `http://localhost:5173`

### بناء الإنتاج

```bash
npm run build
```

### معاينة البناء

```bash
npm run preview
```

## الأوامر الأخرى

```bash
npm run lint       # فحص الكود
npm run format     # تنسيق الكود
npm run test       # تشغيل الاختبارات
npm run knip       # فحص الملفات غير المستخدمة
```

## البنية

```
src/
  ├── components/       مكونات قابلة لإعادة الاستخدام
  ├── config/          إعدادات التطبيق (env, fonts)
  ├── context/         سياقات React (theme, layout, font, direction)
  ├── features/        المزايا الرئيسية (auth, bands, bookings, customers, payments, settings, dashboard)
  ├── hooks/           React hooks مخصصة
  ├── lib/             أدوات مساعدة (api, utils)
  ├── routes/          صفحات TanStack Router
  ├── stores/          مخازن Zustand (auth-store)
  ├── styles/          ملفات CSS عامة
  └── types/           أنواع TypeScript المشتركة
```

## الاستضافة

تم تكوين المشروع للاستضافة على **Vercel**. ملف `vercel.json` يحتوي على إعدادات SPA rewrite.

## الترخيص

MIT - مع الشكر لمشروع [shadcn-admin](https://github.com/satnaing/shadcn-admin) الأصلي.
