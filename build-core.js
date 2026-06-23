/* ============================================================
   build.js — Static Site Generator برای چوبینه (Choobineh)
   ------------------------------------------------------------
   فقط Node.js پایه (fs/path) استفاده شده، بدون هیچ پکیج خارجی.
   اجرا: node build.js
   این اسکریپت تمام فایل‌های data/*.json را می‌خواند و صفحات
   HTML استاتیک (هر پروژه و هر مقاله یک صفحه‌ی مستقل) + sitemap.xml
   را در ریشه‌ی پروژه می‌سازد.

   نحوه‌ی کار روزانه (بدون نیاز به دست‌زدن به کد):
   1) فایل data/projects.json یا data/blog.json را در GitHub
      ویرایش کنید و آیتم جدید را همیشه ابتدای آرایه اضافه کنید.
   2) دستور `node build.js` را اجرا کنید (لوکال یا با GitHub Action).
   3) فایل‌های ساخته‌شده را commit و push کنید.
   ============================================================ */

const fs = require("fs");
const path = require("path");

const ROOT = __dirname;

/* ---------------- پیکربندی سایت ---------------- */
const SITE = {
  name: "چوبینه",
  nameLatin: "Choobineh",
  tagline: "اجرای تخصصی دکوراسیون داخلی با MDF",
  // ⚠️ پیش از انتشار، این آدرس را با دامنه‌ی واقعی خود جایگزین کنید
  url: "https://choobineh.ir",
  phone: "021-91234567",
  phoneDisplay: "۰۲۱-۹۱۲۳۴۵۶۷",
  mobile: "0912-345-6789",
  email: "info@choobineh.ir",
  addressFull: "تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۱۲۰، واحد ۳",
  city: "تهران",
  instagram: "https://instagram.com/choobineh",
  telegram: "https://t.me/choobineh",
  whatsapp: "https://wa.me/989123456789",
  lat: 35.7592,
  lng: 51.4111,
  workHours: "شنبه تا پنج‌شنبه، ۹ تا ۱۸"
};

/* ---------------- بارگذاری داده‌ها ---------------- */
function readJSON(file) {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "data", file), "utf8"));
}
const services = readJSON("services.json");
const projects = readJSON("projects.json");
const blogPosts = readJSON("blog.json");
const testimonials = readJSON("testimonials.json");

const NAV = [
  { href: "index.html", label: "خانه" },
  { href: "services.html", label: "خدمات" },
  { href: "portfolio.html", label: "نمونه کارها" },
  { href: "blog.html", label: "وبلاگ" },
  { href: "about.html", label: "درباره ما" },
  { href: "contact.html", label: "تماس با ما" }
];

/* ============================================================
   ابزارهای کمکی HTML / SEO
   ============================================================ */

function head(meta, base) {
  var canonical = SITE.url + "/" + (meta.path || "");
  var ogImage = meta.image ? SITE.url + "/" + meta.image.replace(/^\/+/, "") : SITE.url + "/assets/images/og-cover.jpg";
  var schema = meta.schema ? '<script type="application/ld+json">' + JSON.stringify(meta.schema) + "</script>" : "";
  return (
    '<meta charset="UTF-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1.0">\n' +
    "<title>" + meta.title + "</title>\n" +
    '<meta name="description" content="' + meta.description + '">\n' +
    '<link rel="canonical" href="' + canonical + '">\n' +
    '<meta name="robots" content="index, follow">\n' +
    '<link rel="icon" type="image/svg+xml" href="' + base + 'assets/images/favicon.svg">\n' +
    '<link rel="stylesheet" href="' + base + 'assets/css/style.css">\n' +
    '<meta property="og:type" content="' + (meta.ogType || "website") + '">\n' +
    '<meta property="og:title" content="' + meta.title + '">\n' +
    '<meta property="og:description" content="' + meta.description + '">\n' +
    '<meta property="og:url" content="' + canonical + '">\n' +
    '<meta property="og:image" content="' + ogImage + '">\n' +
    '<meta property="og:locale" content="fa_IR">\n' +
    '<meta property="og:site_name" content="' + SITE.name + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:title" content="' + meta.title + '">\n' +
    '<meta name="twitter:description" content="' + meta.description + '">\n' +
    '<meta name="twitter:image" content="' + ogImage + '">\n' +
    schema
  );
}

function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.name,
    image: SITE.url + "/assets/images/og-cover.jpg",
    "@id": SITE.url,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.addressFull,
      addressLocality: SITE.city,
      addressCountry: "IR"
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.lat,
      longitude: SITE.lng
    },
    priceRange: "$$",
    openingHours: "Sa-Th 09:00-18:00",
    sameAs: [SITE.instagram, SITE.telegram]
  };
}

function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(function (it, i) {
      return {
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        item: SITE.url + "/" + it.path
      };
    })
  };
}

function brandMarkSVG() {
  return (
    '<svg class="brand-mark" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
    '<rect x="3" y="6" width="30" height="7" rx="1.5" fill="#25402f" transform="rotate(-4 18 9.5)"/>' +
    '<rect x="5" y="17" width="32" height="7" rx="1.5" fill="#b08a5b" transform="rotate(3 21 20.5)"/>' +
    '<rect x="4" y="28" width="26" height="7" rx="1.5" fill="#16261f" transform="rotate(-2 17 31.5)"/>' +
    "</svg>"
  );
}

function headerHTML(base, currentHref) {
  var navItems = NAV.map(function (item) {
    var isCurrent = item.href === currentHref;
    return (
      '<li><a href="' + base + item.href + '"' + (isCurrent ? ' aria-current="page"' : "") + ">" + item.label + "</a></li>"
    );
  }).join("");

  return (
    '<header class="site-header">\n' +
    '<div class="container header-inner">\n' +
    '<a href="' + base + 'index.html" class="brand">' + brandMarkSVG() +
    "<span>" + SITE.name + "<small>" + SITE.tagline + "</small></span></a>\n" +
    '<nav class="main-nav" id="main-nav" aria-label="منوی اصلی">\n' +
    '<ul class="nav-list">' + navItems + "</ul>\n" +
    '<a href="' + base + 'contact.html" class="btn btn-primary nav-cta">درخواست مشاوره رایگان</a>\n' +
    "</nav>\n" +
    '<button class="nav-toggle" aria-label="باز کردن منو" aria-expanded="false" aria-controls="main-nav">' +
    "<span></span><span></span><span></span>" +
    "</button>\n" +
    "</div>\n" +
    "</header>"
  );
}

function footerHTML(base) {
  var serviceLinks = services.slice(0, 6).map(function (s) {
    return '<li><a href="' + base + "services.html#" + s.slug + '">' + s.title + "</a></li>";
  }).join("");

  return (
    '<footer class="site-footer">\n' +
    '<div class="container">\n' +
    '<div class="footer-grid">\n' +
    '<div class="footer-brand">\n' +
    '<a href="' + base + 'index.html" class="brand">' + brandMarkSVG() + "<span>" + SITE.name + "</span></a>\n" +
    "<p>" + SITE.tagline + "؛ از طراحی تا اجرا و نصب، با متریال درجه یک و یراق‌آلات اصل.</p>\n" +
    '<div class="footer-social">\n' +
    '<a href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="اینستاگرام چوبینه">IG</a>\n' +
    '<a href="' + SITE.telegram + '" target="_blank" rel="noopener" aria-label="تلگرام چوبینه">TG</a>\n' +
    '<a href="' + SITE.whatsapp + '" target="_blank" rel="noopener" aria-label="واتساپ چوبینه">WA</a>\n' +
    "</div>\n</div>\n" +
    '<div class="footer-col"><h4>خدمات</h4><ul>' + serviceLinks + "</ul></div>\n" +
    '<div class="footer-col"><h4>دسترسی سریع</h4><ul>' +
    '<li><a href="' + base + 'portfolio.html">نمونه کارها</a></li>' +
    '<li><a href="' + base + 'blog.html">وبلاگ</a></li>' +
    '<li><a href="' + base + 'about.html">درباره ما</a></li>' +
    '<li><a href="' + base + 'contact.html">تماس با ما</a></li>' +
    "</ul></div>\n" +
    '<div class="footer-col"><h4>اطلاعات تماس</h4><ul>' +
    '<li><a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + "</a></li>" +
    '<li><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></li>" +
    "<li>" + SITE.addressFull + "</li>" +
    "<li>" + SITE.workHours + "</li>" +
    "</ul></div>\n" +
    "</div>\n" +
    '<div class="footer-bottom">\n' +
    "<span>© <span data-current-year></span> " + SITE.name + ". تمامی حقوق محفوظ است.</span>\n" +
    "<span>طراحی و اجرا با ❤ برای علاقه‌مندان دکوراسیون چوبی</span>\n" +
    "</div>\n</div>\n</footer>\n" +
    '<script src="' + base + 'assets/js/main.js"></script>'
  );
}

function layout(meta, base, currentHref, bodyHTML) {
  return (
    "<!DOCTYPE html>\n" +
    '<html lang="fa" dir="rtl">\n<head>\n' +
    head(meta, base) +
    "\n</head>\n<body>\n" +
    '<a class="skip-link" href="#main">رفتن به محتوای اصلی</a>\n' +
    '<noscript><style>.reveal{opacity:1!important;transform:none!important}</style></noscript>\n' +
    headerHTML(base, currentHref) +
    '\n<main id="main">\n' +
    bodyHTML +
    "\n</main>\n" +
    footerHTML(base) +
    "\n</body>\n</html>\n"
  );
}

function writeFile(relPath, content) {
  var full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log("✓ " + relPath);
}

module.exports = {
  SITE, services, projects, blogPosts, testimonials, NAV,
  head, localBusinessSchema, breadcrumbSchema, brandMarkSVG,
  headerHTML, footerHTML, layout, writeFile, readJSON
};
