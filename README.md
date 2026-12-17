# FalaFilo Portfolio

موقع المدرب الشخصي **أيمن سيد** (قطر) — React + TypeScript + Tailwind + Vite، عربي/إنجليزي، مع Prerender لكل صفحة.

## التشغيل
```bash
npm install
npm run dev
npm run build
```

## ما يجب إكماله قبل الإعلان عن الموقع (`src/data/site.ts`)
- [ ] `whatsapp`: الرقم بصيغة 974XXXXXXXX (النموذج لا يرسل بدونه)
- [ ] `photo`: ضع الصورة في `public/images/ayman.webp` (نسبة 4:5) ثم اكتب `/images/ayman.webp`
- [ ] `email` و `location` و `social` (اختياري)
- [ ] `coach.title`: المسمى المهني الحالي مقترح
- [ ] `url`: غيّره إن اختلف رابط Vercel أو ربطت دومين
- [ ] تأكد من حقوق استخدام صور `public/images`

المقالات في `src/data/articles.ts` (حدّث `published` عند إضافة مقال)، ونصوص الإضافات في `src/data/extra.ts`.

النصوص في `src/data/content.ts`، وعناوين وأوصاف SEO في `src/data/seo.ts`.

## النشر على Vercel
1. ارفع المشروع إلى GitHub:
```bash
git init && git add . && git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/devmohamedaba/FalaFilo-Portfolio.git
git push -u origin main
```
2. من Vercel: Add New > Project، اختر المستودع، واجعل اسم المشروع `falafilo-portfolio` ثم Deploy.

## بعد النشر
- Google Search Console: أضف الموقع وأرسل `/sitemap.xml`
- اختبر البيانات المنظمة بأداة Rich Results Test
- راجع Lighthouse ومعاينة المشاركة (Facebook Sharing Debugger)
- أنشئ Google Business Profile
