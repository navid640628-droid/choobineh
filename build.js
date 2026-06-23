/* build.js — نقطه‌ی ورود اصلی ساخت سایت. اجرا با: node build.js */
const core = require("./build-core.js");
const {
  SITE, services, projects, blogPosts, testimonials,
  head, localBusinessSchema, breadcrumbSchema,
  layout, writeFile
} = core;
const fs = require("fs");
const path = require("path");

/* ---------------- کارت‌های قابل‌استفاده مجدد ---------------- */

function serviceIconSVG() {
  return (
    '<svg viewBox="0 0 52 52" class="icon-wrap" aria-hidden="true">' +
    '<rect x="4" y="10" width="44" height="9" rx="2" fill="#25402f"/>' +
    '<rect x="4" y="22" width="44" height="9" rx="2" fill="#b08a5b"/>' +
    '<rect x="4" y="34" width="44" height="9" rx="2" fill="#e9e7df"/>' +
    "</svg>"
  );
}

function serviceCard(s, base) {
  return (
    '<article class="card-service reveal">' +
    serviceIconSVG() +
    "<h3>" + s.title + "</h3>" +
    "<p>" + s.shortDescription + "</p>" +
    '<a class="card-link" href="' + base + "services.html#" + s.slug + '">مشاهده جزئیات</a>' +
    "</article>"
  );
}

function projectCard(p, base) {
  return (
    '<article class="card-project reveal" data-category="' + p.category + '" data-title="' + p.title + '" data-city="' + p.city + '">' +
    '<a class="cover-link" href="' + base + "projects/" + p.slug + '.html" aria-label="' + p.title + '"></a>' +
    '<div class="thumb"><img src="' + base + p.image + '" alt="' + p.title + '" loading="lazy" width="800" height="600"></div>' +
    '<div class="info">' +
    '<span class="tag">' + p.categoryTitle + "</span>" +
    "<h3>" + p.title + "</h3>" +
    '<div class="meta">' + p.city + " · " + p.area + "</div>" +
    "</div>" +
    "</article>"
  );
}

function blogCard(post, base) {
  return (
    '<article class="card-project reveal" data-category="blog">' +
    '<a class="cover-link" href="' + base + "blog/" + post.slug + '.html" aria-label="' + post.title + '"></a>' +
    '<div class="thumb"><img src="' + base + post.image + '" alt="' + post.title + '" loading="lazy" width="700" height="460"></div>' +
    '<div class="info">' +
    '<span class="tag">' + post.category + "</span>" +
    "<h3>" + post.title + "</h3>" +
    '<div class="meta">' + post.excerpt.slice(0, 70) + "…</div>" +
    "</div>" +
    "</article>"
  );
}

function testimonialCard(t) {
  return (
    '<article class="testi-card reveal">' +
    '<p class="quote">«' + t.text + "»</p>" +
    '<div class="who"><div><strong>' + t.name + "</strong><span>" + t.city + "</span></div>" +
    '<span class="service-tag">' + t.service + "</span></div>" +
    "</article>"
  );
}

/* ============================================================
   ۱) صفحه‌ی خانه
   ============================================================ */
function buildHome() {
  var base = "";
  var meta = {
    title: SITE.name + " | اجرای حرفه‌ای کابینت، کمد دیواری و دکوراسیون MDF",
    description: "چوبینه؛ طراحی و اجرای کابینت آشپزخانه، کمد دیواری، تی‌وی وال، کافی بار، جاکفشی و آینه، کاور شوفاژ و دیوارپوش با متریال درجه یک و یراق‌آلات اصل.",
    path: "index.html",
    image: "assets/images/og-cover.jpg",
    schema: localBusinessSchema()
  };

  var featured = projects.slice(0, 6);
  var galleryImgs = projects.slice(0, 5);

  var body =
    '<section class="hero">' +
    '<div class="container hero-grid">' +
    "<div>" +
    '<span class="eyebrow hero-eyebrow">دکوراسیون داخلی با MDF</span>' +
    "<h1>فضای خانه‌ی شما را با چوب طراحی می‌کنیم</h1>" +
    '<p class="lede">از کابینت آشپزخانه تا دیوارپوش پذیرایی؛ تیم چوبینه طراحی، ساخت و نصب را در یک مسیر شفاف و بدون دردسر برای شما انجام می‌دهد.</p>' +
    '<div class="hero-actions">' +
    '<a href="contact.html" class="btn btn-primary">درخواست مشاوره رایگان</a>' +
    '<a href="portfolio.html" class="btn btn-outline btn-on-dark">دیدن نمونه کارها</a>' +
    "</div>" +
    '<div class="hero-stats">' +
    '<div><strong>+۴۵۰</strong><span>پروژه اجراشده</span></div>' +
    '<div><strong>۹ سال</strong><span>تجربه اجرایی</span></div>' +
    '<div><strong>۷ شهر</strong><span>پوشش اجرا</span></div>' +
    "</div>" +
    "</div>" +
    '<div class="panel-stack" aria-hidden="true">' +
    '<div class="plank"><span class="seam-line"></span></div>' +
    '<div class="plank"><span class="seam-line"></span></div>' +
    '<div class="plank"><span class="seam-line"></span></div>' +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section">' +
    '<div class="container intro-grid">' +
    '<img src="assets/images/about-intro.svg" alt="کارگاه و نمونه‌کار چوبینه" loading="lazy" width="760" height="620">' +
    "<div>" +
    '<span class="eyebrow">درباره‌ی چوبینه</span>' +
    "<h2>هر متر از خانه‌ی شما، یک پروژه‌ی جداست</h2>" +
    '<span class="seam"></span>' +
    "<p>ما باور داریم بهترین نتیجه وقتی به‌دست می‌آید که اندازه‌گیری دقیق، طراحی متناسب با سبک زندگی شما و اجرای تمیز در کنار هم باشند. تیم چوبینه از مرحله‌ی مشاوره تا نصب نهایی، همراه شماست.</p>" +
    '<ul class="intro-points">' +
    "<li>طراحی سه‌بعدی پیش از اجرا</li>" +
    "<li>متریال درجه یک و یراق‌آلات اصل</li>" +
    "<li>تحویل طبق زمان‌بندی توافق‌شده</li>" +
    "<li>گارانتی اجرا و خدمات پس از فروش</li>" +
    "</ul>" +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section section--alt">' +
    '<div class="container">' +
    '<div class="section-head center">' +
    '<span class="eyebrow">خدمات اصلی</span>' +
    "<h2>هر آنچه برای دکوراسیون چوبی خانه نیاز دارید</h2>" +
    '<span class="seam seam--center"></span>' +
    "<p>از آشپزخانه تا اتاق خواب، هر بخش از خانه یک راه‌حل طراحی‌شده می‌خواهد.</p>" +
    "</div>" +
    '<div class="grid grid--4">' +
    services.map(function (s) { return serviceCard(s, base); }).join("") +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section">' +
    '<div class="container">' +
    '<div class="section-head center">' +
    '<span class="eyebrow">نمونه پروژه‌ها</span>' +
    "<h2>چند نمونه از کارهای اخیر ما</h2>" +
    '<span class="seam seam--center"></span>' +
    "</div>" +
    '<div class="grid grid--3" data-portfolio-grid>' +
    featured.map(function (p) { return projectCard(p, base); }).join("") +
    "</div>" +
    '<div class="section-foot"><a href="portfolio.html" class="btn btn-outline">مشاهده همه‌ی نمونه کارها</a></div>' +
    "</div>" +
    "</section>" +

    '<section class="section section--alt">' +
    '<div class="container">' +
    '<div class="section-head center">' +
    '<span class="eyebrow">چرا چوبینه</span>' +
    "<h2>مزایای همکاری با ما</h2>" +
    '<span class="seam seam--center"></span>' +
    "</div>" +
    '<div class="why-grid">' +
    '<div class="why-item reveal"><div class="num">۰۱</div><h3>طراحی پیش از اجرا</h3><p>هر پروژه با طرح سه‌بعدی شروع می‌شود تا پیش از ساخت، نتیجه را ببینید.</p></div>' +
    '<div class="why-item reveal"><div class="num">۰۲</div><h3>متریال درجه یک</h3><p>MDF، ممبران و یراق‌آلات از برندهای معتبر، بدون استفاده از متریال درجه دو.</p></div>' +
    '<div class="why-item reveal"><div class="num">۰۳</div><h3>اندازه‌گیری دقیق</h3><p>اندازه‌گیری حضوری توسط تیم فنی پیش از هرگونه ساخت یا برش.</p></div>' +
    '<div class="why-item reveal"><div class="num">۰۴</div><h3>گارانتی اجرا</h3><p>گارانتی کتبی روی اجرا و خدمات پس از فروش برای آرامش خاطر شما.</p></div>' +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section">' +
    '<div class="container">' +
    '<div class="section-head center">' +
    '<span class="eyebrow">گالری تصاویر</span>' +
    "<h2>نگاهی به فضاهایی که ساخته‌ایم</h2>" +
    '<span class="seam seam--center"></span>' +
    "</div>" +
    '<div class="gallery-grid">' +
    galleryImgs.map(function (p, i) {
      return '<a href="' + "projects/" + p.slug + '.html" class="' + (i === 0 ? "span-2" : "") + '">' +
        '<img src="' + p.image + '" alt="' + p.title + '" loading="lazy" width="400" height="300"></a>';
    }).join("") +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section section--alt">' +
    '<div class="container">' +
    '<div class="section-head center">' +
    '<span class="eyebrow">نظر مشتریان</span>' +
    "<h2>تجربه‌ی کسانی که با ما کار کرده‌اند</h2>" +
    '<span class="seam seam--center"></span>' +
    "</div>" +
    '<div class="testi-track">' +
    testimonials.slice(0, 6).map(testimonialCard).join("") +
    "</div>" +
    "</div>" +
    "</section>" +

    '<section class="section">' +
    '<div class="container">' +
    '<div class="cta-band reveal">' +
    "<h2>برای مشاوره‌ی رایگان آماده‌اید؟</h2>" +
    "<p>کافی است متراژ و نیاز خود را برای ما بفرستید؛ کارشناسان چوبینه در کمتر از ۲۴ ساعت با شما تماس می‌گیرند.</p>" +
    '<div class="cta-actions">' +
    '<a href="contact.html" class="btn btn-primary">درخواست مشاوره رایگان</a>' +
    '<a href="tel:' + SITE.phone + '" class="btn btn-outline btn-on-dark">تماس مستقیم: ' + SITE.phoneDisplay + "</a>" +
    "</div>" +
    "</div>" +
    "</div>" +
    "</section>";

  writeFile("index.html", layout(meta, base, "index.html", body));
}

/* ============================================================
   ۲) صفحه‌ی خدمات
   ============================================================ */
function buildServices() {
  var base = "";
  var meta = {
    title: "خدمات دکوراسیون MDF | " + SITE.name,
    description: "کابینت آشپزخانه، کمد دیواری، تی‌وی وال، کافی بار، جاکفشی و آینه، کاور شوفاژ و دیوارپوش — طراحی و اجرای کامل توسط چوبینه.",
    path: "services.html",
    image: "assets/images/og-cover.jpg",
    schema: breadcrumbSchema([{ name: "خانه", path: "index.html" }, { name: "خدمات", path: "services.html" }])
  };

  var serviceSections = services.map(function (s) {
    return (
      '<article class="section section--tight" id="' + s.slug + '" style="border-top:1px solid rgba(22,38,31,.08)">' +
      '<div class="container">' +
      '<div class="intro-grid">' +
      '<img src="' + s.image + '" alt="' + s.title + '" loading="lazy" width="640" height="480">' +
      "<div>" +
      '<span class="eyebrow">خدمات چوبینه</span>' +
      "<h2>" + s.title + "</h2>" +
      '<span class="seam"></span>' +
      "<p>" + s.description + "</p>" +
      '<ul class="intro-points">' +
      s.features.map(function (f) { return "<li>" + f + "</li>"; }).join("") +
      "</ul>" +
      '<a href="portfolio.html?category=' + s.slug + '" class="btn btn-outline" style="margin-top:1rem">دیدن نمونه‌کارهای ' + s.title + "</a>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }).join("");

  var body =
    '<section class="page-header">' +
    '<div class="container">' +
    '<div class="breadcrumb"><a href="index.html">خانه</a> / خدمات</div>' +
    "<h1>خدمات دکوراسیون داخلی با MDF</h1>" +
    '<p style="color:rgba(255,253,249,.78);max-width:60ch">از کابینت آشپزخانه تا دیوارپوش دکوراتیو؛ هر خدمت با مشاوره، طراحی سه‌بعدی، ساخت در کارگاه و نصب حرفه‌ای همراه است.</p>' +
    "</div>" +
    "</section>" +
    serviceSections;

  writeFile("services.html", layout(meta, base, "services.html", body));
}

/* ============================================================
   ۳) صفحه‌ی نمونه کارها (با فیلتر و جستجو)
   ============================================================ */
function buildPortfolio() {
  var base = "";
  var meta = {
    title: "نمونه کارها | " + SITE.name,
    description: "مجموعه‌ای از پروژه‌های اجراشده‌ی چوبینه در کابینت آشپزخانه، کمد دیواری، تی‌وی وال، کافی بار، جاکفشی، کاور شوفاژ و دیوارپوش.",
    path: "portfolio.html",
    image: "assets/images/og-cover.jpg",
    schema: breadcrumbSchema([{ name: "خانه", path: "index.html" }, { name: "نمونه کارها", path: "portfolio.html" }])
  };

  var filterBtns = '<button class="filter-btn is-active" data-filter="all">همه</button>' +
    services.map(function (s) {
      return '<button class="filter-btn" data-filter="' + s.slug + '">' + s.title + "</button>";
    }).join("");

  var body =
    '<section class="page-header">' +
    '<div class="container">' +
    '<div class="breadcrumb"><a href="index.html">خانه</a> / نمونه کارها</div>' +
    "<h1>نمونه کارهای اجراشده‌ی چوبینه</h1>" +
    '<p style="color:rgba(255,253,249,.78)">' + projects.length + ' پروژه در دسته‌بندی‌های مختلف — برای دیدن جزئیات هر پروژه روی آن کلیک کنید.</p>' +
    "</div>" +
    "</section>" +
    '<section class="section">' +
    '<div class="container">' +
    '<div class="search-row"><input type="search" class="search-input" data-search-input placeholder="جستجو بر اساس نام پروژه یا شهر…" aria-label="جستجوی پروژه"></div>' +
    '<div class="filter-bar">' + filterBtns + "</div>" +
    '<div class="grid grid--3" data-portfolio-grid>' +
    projects.map(function (p) { return projectCard(p, base); }).join("") +
    "</div>" +
    '<div class="empty-state" data-empty-state style="display:none">پروژه‌ای با این مشخصات پیدا نشد. لطفاً فیلتر دیگری را امتحان کنید.</div>' +
    "</div>" +
    "</section>";

  writeFile("portfolio.html", layout(meta, base, "portfolio.html", body));
}

/* ============================================================
   ۴) صفحه‌ی وبلاگ
   ============================================================ */
function buildBlog() {
  var base = "";
  var meta = {
    title: "وبلاگ دکوراسیون داخلی | " + SITE.name,
    description: "مقالات آموزشی درباره انتخاب متریال، طراحی داخلی کابینت و کمد، ترندهای تی‌وی وال و نگهداری دکوراسیون چوبی خانه.",
    path: "blog.html",
    image: "assets/images/og-cover.jpg",
    schema: breadcrumbSchema([{ name: "خانه", path: "index.html" }, { name: "وبلاگ", path: "blog.html" }])
  };

  var body =
    '<section class="page-header">' +
    '<div class="container">' +
    '<div class="breadcrumb"><a href="index.html">خانه</a> / وبلاگ</div>' +
    "<h1>وبلاگ چوبینه</h1>" +
    '<p style="color:rgba(255,253,249,.78)">راهنماهای کاربردی برای انتخاب متریال، طراحی داخلی و نگهداری دکوراسیون چوبی.</p>' +
    "</div>" +
    "</section>" +
    '<section class="section">' +
    '<div class="container">' +
    '<div class="grid grid--3">' +
    blogPosts.map(function (post) { return blogCard(post, base); }).join("") +
    "</div>" +
    "</div>" +
    "</section>";

  writeFile("blog.html", layout(meta, base, "blog.html", body));
}

/* ============================================================
   ۵) صفحه‌ی درباره ما
   ============================================================ */
function buildAbout() {
  var base = "";
  var meta = {
    title: "درباره ما | " + SITE.name,
    description: "آشنایی با تیم چوبینه، ارزش‌ها و مسیر رشد ما در زمینه‌ی طراحی و اجرای دکوراسیون داخلی با MDF.",
    path: "about.html",
    image: "assets/images/og-cover.jpg",
    schema: breadcrumbSchema([{ name: "خانه", path: "index.html" }, { name: "درباره ما", path: "about.html" }])
  };

  var body =
    '<section class="page-header">' +
    '<div class="container">' +
    '<div class="breadcrumb"><a href="index.html">خانه</a> / درباره ما</div>' +
    "<h1>درباره چوبینه</h1>" +
    '<p style="color:rgba(255,253,249,.78);max-width:60ch">داستان ما از یک کارگاه کوچک نجاری شروع شد و امروز به تیمی تبدیل شده که دکوراسیون چوبی صدها خانه را طراحی و اجرا کرده است.</p>' +
    "</div>" +
    "</section>" +
    '<section class="section">' +
    '<div class="container intro-grid">' +
    '<img src="assets/images/about-intro.svg" alt="کارگاه چوبینه" loading="lazy" width="760" height="620">' +
    "<div>" +
    '<span class="eyebrow">داستان ما</span>' +
    "<h2>از یک کارگاه کوچک تا تیم متخصص دکوراسیون</h2>" +
    '<span class="seam"></span>' +
    "<p>چوبینه با یک هدف ساده شکل گرفت: کاری که در نگاه اول زیبا باشد و در استفاده‌ی روزمره هم دوام بیاورد. در طول این سال‌ها، با تمرکز بر اندازه‌گیری دقیق، انتخاب متریال درست و نصب تمیز، توانستیم اعتماد خانواده‌های بیشتری را جذب کنیم.</p>" +
    "<p>امروز تیم ما شامل طراحان داخلی، نجاران مجرب و تیم نصب اختصاصی است که هرکدام مسئولیت یک بخش از مسیر پروژه را بر عهده دارند تا نتیجه‌ی نهایی، دقیقاً همان چیزی باشد که در طرح اولیه دیده‌اید.</p>" +
    "</div>" +
    "</div>" +
    "</section>" +
    '<section class="section section--alt">' +
    '<div class="container">' +
    '<div class="section-head center"><span class="eyebrow">ارزش‌های ما</span><h2>اصولی که در هر پروژه رعایت می‌کنیم</h2><span class="seam seam--center"></span></div>' +
    '<div class="value-grid">' +
    '<div class="why-item reveal"><h3>شفافیت در قیمت‌گذاری</h3><p>پیش از شروع کار، فاکتور دقیق و بدون هزینه‌ی پنهان در اختیار شما قرار می‌گیرد.</p></div>' +
    '<div class="why-item reveal"><h3>تعهد به زمان‌بندی</h3><p>زمان تحویل از ابتدا مشخص و در طول اجرا پایبند به آن هستیم.</p></div>' +
    '<div class="why-item reveal"><h3>کیفیت قابل گارانتی</h3><p>هر پروژه با گارانتی کتبی روی اجرا و یراق‌آلات تحویل داده می‌شود.</p></div>' +
    "</div>" +
    "</div>" +
    "</section>" +
    '<section class="section">' +
    '<div class="container">' +
    '<div class="section-head center"><span class="eyebrow">مسیر رشد</span><h2>چوبینه در یک نگاه</h2><span class="seam seam--center"></span></div>' +
    '<div class="timeline">' +
    '<div class="timeline-item reveal"><div class="year">سال اول</div><div><h3>شروع کار با تمرکز بر کابینت آشپزخانه</h3><p>تمرکز اولیه روی اجرای کابینت آشپزخانه برای خانواده‌های تهرانی، با تاکید بر اندازه‌گیری دقیق.</p></div></div>' +
    '<div class="timeline-item reveal"><div class="year">سال‌های میانی</div><div><h3>گسترش به کمد دیواری، تی‌وی وال و کافی بار</h3><p>با افزایش تقاضا، خدمات به سایر بخش‌های خانه گسترش پیدا کرد و تیم طراحی داخلی شکل گرفت.</p></div></div>' +
    '<div class="timeline-item reveal"><div class="year">امروز</div><div><h3>پوشش هفت شهر و تیم نصب اختصاصی</h3><p>اکنون چوبینه با تیم نصب اختصاصی، پروژه‌ها را در چند شهر بزرگ کشور اجرا می‌کند.</p></div></div>' +
    "</div>" +
    "</div>" +
    "</section>";

  writeFile("about.html", layout(meta, base, "about.html", body));
}

/* ============================================================
   ۶) صفحه‌ی تماس با ما
   ============================================================ */
function buildContact() {
  var base = "";
  var meta = {
    title: "تماس با ما | " + SITE.name,
    description: "برای مشاوره‌ی رایگان و دریافت استعلام قیمت، با تیم چوبینه در ارتباط باشید.",
    path: "contact.html",
    image: "assets/images/og-cover.jpg",
    schema: breadcrumbSchema([{ name: "خانه", path: "index.html" }, { name: "تماس با ما", path: "contact.html" }])
  };

  var serviceOptions = services.map(function (s) {
    return '<option value="' + s.slug + '">' + s.title + "</option>";
  }).join("");

  var body =
    '<section class="page-header">' +
    '<div class="container">' +
    '<div class="breadcrumb"><a href="index.html">خانه</a> / تماس با ما</div>' +
    "<h1>تماس با چوبینه</h1>" +
    '<p style="color:rgba(255,253,249,.78)">فرم زیر را پر کنید یا مستقیم با ما تماس بگیرید؛ کارشناسان ما در کمتر از ۲۴ ساعت پاسخ می‌دهند.</p>' +
    "</div>" +
    "</section>" +
    '<section class="section">' +
    '<div class="container">' +
    '<div class="contact-info-grid">' +
    '<div class="contact-info-card reveal"><h3>تلفن تماس</h3><p><a href="tel:' + SITE.phone + '">' + SITE.phoneDisplay + '</a></p><p><a href="' + SITE.whatsapp + '">واتساپ: ' + SITE.mobile + "</a></p></div>" +
    '<div class="contact-info-card reveal"><h3>ایمیل</h3><p><a href="mailto:' + SITE.email + '">' + SITE.email + "</a></p></div>" +
    '<div class="contact-info-card reveal"><h3>آدرس دفتر</h3><p>' + SITE.addressFull + "</p><p>" + SITE.workHours + "</p></div>" +
    "</div>" +
    '<div class="detail-grid">' +
    "<div>" +
    '<div class="form-success" data-form-success>پیام شما با موفقیت ثبت شد. به‌زودی با شما تماس می‌گیریم.</div>' +
    '<form class="form-grid" data-contact-form>' +
    '<div class="field"><label for="name">نام و نام خانوادگی</label><input id="name" name="name" type="text" required></div>' +
    '<div class="field"><label for="phone">شماره تماس</label><input id="phone" name="phone" type="tel" required></div>' +
    '<div class="field full"><label for="service">نوع خدمات مدنظر</label><select id="service" name="service">' + serviceOptions + "</select></div>" +
    '<div class="field full"><label for="message">توضیحات (متراژ، شهر، توضیح پروژه)</label><textarea id="message" name="message" rows="5"></textarea></div>' +
    '<div class="full"><button type="submit" class="btn btn-primary btn-block">ارسال درخواست</button>' +
    '<p class="form-note">⚠️ این فرم در حال حاضر صرفاً نمایشی است و پیام را به سرور ارسال نمی‌کند. برای فعال‌سازی واقعی، آن را به یک سرویس فرم (مثل Formspree) یا Cloudflare Pages Functions متصل کنید.</p>' +
    "</div>" +
    "</form>" +
    "</div>" +
    "<div>" +
    '<div class="map-embed"><iframe src="https://maps.google.com/maps?q=' + SITE.lat + "," + SITE.lng + '&z=14&output=embed" loading="lazy" title="موقعیت دفتر چوبینه"></iframe></div>' +
    "</div>" +
    "</div>" +
    "</div>" +
    "</section>";

  writeFile("contact.html", layout(meta, base, "contact.html", body));
}

/* ============================================================
   ۷) صفحات اختصاصی پروژه‌ها
   ============================================================ */
function buildProjectPages() {
  projects.forEach(function (p, idx) {
    var base = "../";
    var related = projects.filter(function (o) { return o.category === p.category && o.id !== p.id; }).slice(0, 3);
    if (related.length === 0) {
      related = projects.filter(function (o) { return o.id !== p.id; }).slice(0, 3);
    }

    var meta = {
      title: p.title + " | نمونه کار " + p.categoryTitle + " | " + SITE.name,
      description: p.description.slice(0, 155),
      path: "projects/" + p.slug + ".html",
      image: p.image,
      ogType: "article",
      schema: breadcrumbSchema([
        { name: "خانه", path: "index.html" },
        { name: "نمونه کارها", path: "portfolio.html" },
        { name: p.title, path: "projects/" + p.slug + ".html" }
      ])
    };

    var body =
      '<section class="page-header">' +
      '<div class="container">' +
      '<div class="breadcrumb"><a href="../index.html">خانه</a> / <a href="../portfolio.html">نمونه کارها</a> / ' + p.title + "</div>" +
      "<h1>" + p.title + "</h1>" +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="container detail-grid">' +
      '<div class="detail-main">' +
      '<img class="cover" src="' + base + p.image + '" alt="' + p.title + '" loading="lazy" width="800" height="600">' +
      '<div class="detail-body"><h2>درباره‌ی این پروژه</h2><p>' + p.description + "</p></div>" +
      "</div>" +
      '<aside class="detail-meta-list">' +
      "<dl>" +
      "<dt>دسته‌بندی</dt><dd>" + p.categoryTitle + "</dd>" +
      "<dt>موقعیت</dt><dd>" + p.city + "</dd>" +
      "<dt>متراژ</dt><dd>" + p.area + "</dd>" +
      "</dl>" +
      '<a href="../contact.html" class="btn btn-primary btn-block" style="margin-top:1.5rem">درخواست پروژه‌ی مشابه</a>' +
      "</aside>" +
      "</div>" +
      (related.length ? (
        '<div class="container related-grid">' +
        "<h2>پروژه‌های مشابه</h2>" +
        '<div class="grid grid--3">' +
        related.map(function (r) { return projectCard(r, "../"); }).join("") +
        "</div></div>"
      ) : "") +
      "</section>";

    writeFile("projects/" + p.slug + ".html", layout(meta, base, "", body));
  });
}

/* ============================================================
   ۸) صفحات اختصاصی مقالات وبلاگ
   ============================================================ */
function buildBlogPages() {
  blogPosts.forEach(function (post) {
    var base = "../";
    var related = blogPosts.filter(function (o) { return o.id !== post.id; }).slice(0, 3);

    var meta = {
      title: post.title + " | وبلاگ " + SITE.name,
      description: post.excerpt.slice(0, 155),
      path: "blog/" + post.slug + ".html",
      image: post.image,
      ogType: "article",
      schema: {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        image: SITE.url + "/" + post.image,
        datePublished: post.date,
        author: { "@type": "Organization", name: SITE.name },
        publisher: { "@type": "Organization", name: SITE.name }
      }
    };

    var body =
      '<section class="page-header">' +
      '<div class="container">' +
      '<div class="breadcrumb"><a href="../index.html">خانه</a> / <a href="../blog.html">وبلاگ</a> / ' + post.title + "</div>" +
      "<h1>" + post.title + "</h1>" +
      '<p style="color:rgba(255,253,249,.65);font-size:.85rem">دسته‌بندی: ' + post.category + "</p>" +
      "</div>" +
      "</section>" +
      '<section class="section">' +
      '<div class="container detail-grid">' +
      '<div class="detail-main">' +
      '<img class="cover" src="' + base + post.image + '" alt="' + post.title + '" loading="lazy" width="700" height="460">' +
      '<div class="detail-body">' +
      post.content.map(function (para) { return "<p>" + para + "</p>"; }).join("") +
      "</div>" +
      "</div>" +
      '<aside class="detail-meta-list">' +
      "<dl><dt>دسته‌بندی</dt><dd>" + post.category + "</dd></dl>" +
      '<a href="../contact.html" class="btn btn-primary btn-block" style="margin-top:1.5rem">مشاوره‌ی رایگان</a>' +
      "</aside>" +
      "</div>" +
      (related.length ? (
        '<div class="container related-grid">' +
        "<h2>مقالات مرتبط</h2>" +
        '<div class="grid grid--3">' +
        related.map(function (r) {
          return '<article class="card-project reveal">' +
            '<a class="cover-link" href="' + r.slug + '.html" aria-label="' + r.title + '"></a>' +
            '<div class="thumb"><img src="../' + r.image + '" alt="' + r.title + '" loading="lazy" width="700" height="460"></div>' +
            '<div class="info"><span class="tag">' + r.category + "</span><h3>" + r.title + "</h3></div>" +
            "</article>";
        }).join("") +
        "</div></div>"
      ) : "") +
      "</section>";

    writeFile("blog/" + post.slug + ".html", layout(meta, base, "", body));
  });
}

/* ============================================================
   ۹) sitemap.xml و robots.txt
   ============================================================ */
function buildSitemapAndRobots() {
  var urls = ["index.html", "services.html", "portfolio.html", "blog.html", "about.html", "contact.html"];
  projects.forEach(function (p) { urls.push("projects/" + p.slug + ".html"); });
  blogPosts.forEach(function (post) { urls.push("blog/" + post.slug + ".html"); });

  var xml =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(function (u) {
      return "  <url><loc>" + SITE.url + "/" + u + "</loc></url>";
    }).join("\n") +
    "\n</urlset>\n";

  writeFile("sitemap.xml", xml);

  var robots =
    "User-agent: *\n" +
    "Allow: /\n\n" +
    "Sitemap: " + SITE.url + "/sitemap.xml\n";
  writeFile("robots.txt", robots);
}

/* ============================================================
   ۱۰) صفحه‌ی ۴۰۴
   ============================================================ */
function build404() {
  var base = "";
  var meta = {
    title: "صفحه پیدا نشد | " + SITE.name,
    description: "صفحه‌ی مورد نظر پیدا نشد.",
    path: "404.html"
  };
  var body =
    '<section class="section page-404">' +
    '<div class="container">' +
    '<div class="code">۴۰۴</div>' +
    "<h1>این صفحه پیدا نشد</h1>" +
    "<p>ممکن است آدرس اشتباه باشد یا صفحه منتقل شده باشد.</p>" +
    '<a href="index.html" class="btn btn-primary">بازگشت به خانه</a>' +
    "</div>" +
    "</section>";
  writeFile("404.html", layout(meta, base, "", body));
}

/* ============================================================
   اجرای کامل ساخت سایت
   ============================================================ */
function run() {
  buildHome();
  buildServices();
  buildPortfolio();
  buildBlog();
  buildAbout();
  buildContact();
  buildProjectPages();
  buildBlogPages();
  build404();
  buildSitemapAndRobots();
  console.log("\n✅ ساخت سایت با موفقیت کامل شد.");
}

run();
