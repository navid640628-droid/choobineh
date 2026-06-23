# چوبینه (Choobineh) — وب‌سایت دکوراسیون داخلی و اجرای MDF

سایت کاملاً استاتیک، بدون هیچ فریمورک یا کتابخانه‌ی خارجی — فقط HTML، CSS و
Vanilla JavaScript. صفحات اختصاصی هر پروژه و هر مقاله، با یک اسکریپت Node.js
(`build.js`) از روی فایل‌های JSON داخل پوشه‌ی `data/` ساخته می‌شوند تا هم
SEO قوی باشد (هر صفحه یک فایل HTML واقعی دارد) و هم ویرایش محتوا ساده بماند.

## ساختار پروژه

```
choobineh/
├── index.html, services.html, portfolio.html, blog.html, about.html, contact.html, 404.html   ← ساخته‌شده توسط build.js
├── projects/[slug].html        ← یک صفحه به ازای هر پروژه (ساخته‌شده)
├── blog/[slug].html            ← یک صفحه به ازای هر مقاله (ساخته‌شده)
├── sitemap.xml, robots.txt     ← ساخته‌شده
├── data/
│   ├── services.json           ← ۷ دسته‌بندی خدمات
│   ├── projects.json           ← نمونه‌کارها
│   ├── blog.json                ← مقالات وبلاگ
│   └── testimonials.json        ← نظرات مشتریان
├── assets/
│   ├── css/style.css            ← تمام استایل سایت
│   ├── js/main.js               ← منو موبایل، فیلتر/جستجوی نمونه‌کارها، فرم تماس
│   └── images/                  ← تصاویر (در حال حاضر SVG جای‌گزین/Placeholder)
├── build.js, build-core.js      ← اسکریپت ساخت سایت (Static Site Generator)
├── generate-placeholders.js     ← فقط برای ساخت تصاویر جای‌گزین اولیه
└── package.json
```

## مهم‌ترین نکته پیش از انتشار: تصاویر

تمام تصاویر فعلی (`assets/images/*.svg`) **جای‌گزین (Placeholder)** هستند —
ترکیبی گرافیکی از رنگ‌های برند برای اینکه چیدمان و طراحی از همان ابتدا قابل
مشاهده باشد. **پیش از انتشار نهایی باید آن‌ها را با عکس‌های واقعی از
پروژه‌های اجراشده جایگزین کنید.**

برای جایگزینی:
1. عکس واقعی را در `assets/images/` کپی کنید (پیشنهاد فرمت: `.webp` یا `.jpg`،
   عرض حدود ۸۰۰ تا ۱۲۰۰ پیکسل برای سرعت بالا).
2. مقدار فیلد `image` (یا `gallery`) در فایل JSON مربوطه را به نام فایل جدید
   تغییر دهید.
3. `node build.js` را اجرا کنید.

⚠️ هرگز دستور `node generate-placeholders.js` را پس از جایگزینی عکس‌های واقعی
دوباره اجرا نکنید — این اسکریپت فقط برای ساخت اولیه‌ی Placeholderها است و
فایل‌هایی با همان نام را دوباره می‌سازد (بازنویسی می‌کند).

## ویرایش محتوا (بدون نیاز به دست‌زدن به کد)

محتوای کل سایت از چهار فایل JSON در پوشه‌ی `data/` خوانده می‌شود. کافی است:

1. فایل JSON مربوطه را در رابط وب گیت‌هاب (GitHub) باز و ویرایش کنید.
   - آیتم جدید (پروژه یا مقاله‌ی جدید) را همیشه **ابتدای آرایه** اضافه کنید تا
     جدیدترین مورد، اول لیست نمایش داده شود.
   - هر `slug` باید یکتا و فقط شامل حروف لاتین کوچک و خط فاصله باشد (مثل
     `modern-kitchen-tehran`).
   - مقدار `category` در `projects.json` باید دقیقاً برابر یکی از مقادیر
     `slug` در `services.json` باشد تا فیلتر نمونه‌کارها درست کار کند.
2. کامیت (Commit) کنید.
3. اگر GitHub Action فعال باشد (فایل
   `.github/workflows/build-and-deploy.yml`)، سایت به‌صورت خودکار ساخته و
   فایل‌های HTML به‌روزشده commit می‌شوند. در غیر این صورت، به‌صورت محلی
   `node build.js` را اجرا و خروجی را push کنید.

## اجرای محلی (پیش‌نمایش روی کامپیوتر خودتان)

نیاز به Node.js نسخه ۱۶ به بالا دارید (فقط برای ساخت سایت، نه برای اجرای آن).

```bash
node build.js          # ساخت/به‌روزرسانی تمام صفحات HTML از روی JSON
python3 -m http.server 8080   # یا هر سرور استاتیک دیگر، برای پیش‌نمایش
# سپس در مرورگر: http://localhost:8080
```

## استقرار روی GitHub Pages

1. مخزن (Repository) را روی GitHub بسازید و کل این پوشه را push کنید.
2. در تنظیمات مخزن: Settings → Pages → Source را روی شاخه‌ی `main` و پوشه‌ی
   `/ (root)` قرار دهید.
3. اگر دامنه‌ی اختصاصی دارید، آن را در فیلد Custom domain وارد و فایل
   `CNAME` به‌صورت خودکار ساخته می‌شود؛ در غیر این صورت آدرس شما به‌فرم
   `https://username.github.io/repo-name/` خواهد بود.
4. **توجه:** اگر از حالت پروژه (`username.github.io/repo-name/`) استفاده
   می‌کنید، تمام مسیرها در این سایت نسبی (relative) نوشته شده‌اند، پس بدون
   مشکل کار می‌کند. فقط مقدار `SITE.url` در ابتدای `build-core.js` را با
   آدرس واقعی خود جایگزین و `node build.js` را دوباره اجرا کنید تا
   sitemap.xml و تگ‌های canonical/OG درست شوند.

## استقرار روی Cloudflare Pages

1. مخزن GitHub را به Cloudflare Pages متصل کنید.
2. تنظیمات Build:
   - **Framework preset:** None
   - **Build command:** `node build.js` (یا خالی بگذارید اگر فایل‌های
     HTML را از قبل با GitHub Action ساخته و commit کرده‌اید)
   - **Output directory:** `/`
3. دامنه‌ی اختصاصی را در بخش Custom Domains اضافه کنید.

## SEO

- هر صفحه عنوان (`title`) و `meta description` اختصاصی دارد.
- تگ‌های Open Graph و Twitter Card برای پیش‌نمایش در شبکه‌های اجتماعی تنظیم
  شده‌اند (`assets/images/og-cover.jpg` را با تصویر برند واقعی جایگزین کنید).
- Schema.org: `LocalBusiness` در صفحه‌ی خانه، `BreadcrumbList` در صفحات
  داخلی، و `Article` در صفحات وبلاگ.
- `sitemap.xml` و `robots.txt` به‌صورت خودکار توسط `build.js` ساخته می‌شوند.

## پیش از انتشار نهایی این موارد را حتماً به‌روزرسانی کنید (در `build-core.js`)

- `SITE.url` → دامنه‌ی واقعی شما
- `SITE.phone` / `SITE.mobile` / `SITE.email` / `SITE.addressFull`
- `SITE.instagram` / `SITE.telegram` / `SITE.whatsapp`
- `SITE.lat` / `SITE.lng` → برای نمایش صحیح نقشه در صفحه‌ی تماس با ما
- فعال‌سازی واقعی فرم تماس (در حال حاضر فقط نمایشی است — راهنما در پایین
  فرم در `contact.html` آمده است؛ گزینه‌های ساده: Formspree یا
  Cloudflare Pages Functions)
