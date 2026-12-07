# DORY — بورتفوليو شغل المواقع والأنظمة

موقع بورتفوليو عربي (مصري) بستايل **أسود سينمائي**: خلفية سودا، أبيض دافي، وأكسنت عنبري واحد، بحركة 3D خفيفة وانتقالات ناعمة.

## اللي جوه الموقع

- **مقدمة** سينمائية (مرة واحدة في الجلسة).
- **٤ مشاريع** بلينكاتها الحقيقية وصور من الشاشة نفسها:
  - دوري — نظام إدارة عيادات: https://dory-health-os.vercel.app
  - لمسة — متجر إلكتروني: https://mystore-ac6d.vercel.app
  - منصة الأستاذ محسن صابر — منصة تعليمية: https://mohsen-saber-platform.vercel.app
  - أرض — تجربة استكشاف الأرض: https://ard-earth-explorer.vercel.app
- **طريقة الشغل** في أربع خطوات، و**التواصل** بالإيميل بس.

## التفاصيل التقنية

- Vite + React + Tailwind + Framer Motion.
- الـ3D بـ CSS perspective و`transform` بس (من غير WebGL) عشان تشتغل ناعمة على موبايل متوسط.
- خطوط: Alexandria للعناوين، IBM Plex Sans Arabic للنص، IBM Plex Mono للأرقام.
- RTL بالكامل، ومتظبط على الموبايل أولًا، وبحترم `prefers-reduced-motion`.

## التشغيل

```bash
npm install
npm run dev
```

## البناء والنشر

```bash
npm run build   # بيطلع في docs/
```

منشور على GitHub Pages من فرع `main` ومجلد `docs`، والـbase مضبوط على `/portfolio/`:

https://abdelftahmohamed745-beep.github.io/portfolio/

## التواصل

dory.platform.service@gmail.com
