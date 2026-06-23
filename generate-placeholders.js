/* generate-placeholders.js
   Produces on-brand SVG placeholder images (stacked-panel motif)
   for services, projects, and blog posts. These are lightweight
   stand-ins — swap them for real project photography before launch. */
const fs = require("fs");
const path = require("path");

const OUT = path.join(__dirname, "assets", "images");
fs.mkdirSync(OUT, { recursive: true });

const PALETTES = [
  ["#25402f", "#b08a5b", "#f7f4ec"],
  ["#16261f", "#34543d", "#e9e7df"],
  ["#34543d", "#b08a5b", "#fffdf9"],
  ["#1c2420", "#b08a5b", "#e9e7df"]
];

function panelSVG(w, h, label, paletteIndex) {
  var p = PALETTES[paletteIndex % PALETTES.length];
  var bg = p[0], accent = p[1], light = p[2];
  var planks = "";
  var count = 4;
  for (var i = 0; i < count; i++) {
    var py = h * (0.12 + i * 0.19);
    var rot = (i % 2 === 0 ? -1 : 1) * (1.5 + i * 0.4);
    var pw = w * (0.72 - i * 0.04);
    var px = (w - pw) / 2 + (i % 2 === 0 ? -w * 0.04 : w * 0.04);
    var fill = i % 3 === 0 ? accent : (i % 3 === 1 ? light : "#ffffff22");
    planks += '<g transform="rotate(' + rot + ' ' + (px + pw / 2) + ' ' + (py + h * 0.07) + ')">' +
      '<rect x="' + px + '" y="' + py + '" width="' + pw + '" height="' + (h * 0.14) + '" rx="4" fill="' + fill + '" opacity="0.92"/>' +
      '<line x1="' + (px + pw * 0.08) + '" y1="' + (py + h * 0.07) + '" x2="' + (px + pw * 0.92) + '" y2="' + (py + h * 0.07) + '" stroke="' + bg + '" stroke-opacity="0.18" stroke-width="1.5"/>' +
      "</g>";
  }
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + " " + h + '" role="img" aria-label="' + label + '">' +
    '<rect width="' + w + '" height="' + h + '" fill="' + bg + '"/>' +
    '<rect width="' + w + '" height="' + h + '" fill="url(#g)"/>' +
    '<defs><radialGradient id="g" cx="30%" cy="20%" r="80%">' +
    '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.06"/>' +
    '<stop offset="100%" stop-color="#000000" stop-opacity="0.12"/>' +
    "</radialGradient></defs>" +
    planks +
    "</svg>";
}

var targets = [
  // services
  { file: "service-cabinet.svg", w: 640, h: 480, label: "کابینت آشپزخانه", p: 0 },
  { file: "service-closet.svg", w: 640, h: 480, label: "کمد دیواری", p: 1 },
  { file: "service-tvwall.svg", w: 640, h: 480, label: "تی‌وی وال", p: 2 },
  { file: "service-coffeebar.svg", w: 640, h: 480, label: "کافی بار", p: 3 },
  { file: "service-shoemirror.svg", w: 640, h: 480, label: "جاکفشی و آینه", p: 0 },
  { file: "service-radiator.svg", w: 640, h: 480, label: "کاور شوفاژ", p: 1 },
  { file: "service-panel.svg", w: 640, h: 480, label: "دیوارپوش و پانل دکوراتیو", p: 2 },
  // projects
  { file: "project-cabinet-1.svg", w: 800, h: 600, label: "کابینت مدرن هایگلاس سفید", p: 0 },
  { file: "project-cabinet-1b.svg", w: 800, h: 600, label: "کابینت مدرن هایگلاس سفید - نمای دیگر", p: 0 },
  { file: "project-cabinet-2.svg", w: 800, h: 600, label: "کابینت ممبران طرح گردو", p: 1 },
  { file: "project-cabinet-3.svg", w: 800, h: 600, label: "کابینت لوکس ویلایی", p: 2 },
  { file: "project-closet-1.svg", w: 800, h: 600, label: "کمد دیواری تمام‌دیوار", p: 1 },
  { file: "project-closet-2.svg", w: 800, h: 600, label: "کمد دیواری اتاق کودک", p: 3 },
  { file: "project-tvwall-1.svg", w: 800, h: 600, label: "تی‌وی وال با نورپردازی مخفی", p: 2 },
  { file: "project-tvwall-2.svg", w: 800, h: 600, label: "تی‌وی وال مینیمال خاکستری", p: 0 },
  { file: "project-coffeebar-1.svg", w: 800, h: 600, label: "کافی بار آپارتمانی", p: 3 },
  { file: "project-shoemirror-1.svg", w: 800, h: 600, label: "جاکفشی و آینه ورودی", p: 0 },
  { file: "project-radiator-1.svg", w: 800, h: 600, label: "کاور شوفاژ پذیرایی", p: 1 },
  { file: "project-panel-1.svg", w: 800, h: 600, label: "دیوارپوش موجی سه‌بعدی", p: 2 },
  { file: "project-panel-2.svg", w: 800, h: 600, label: "دیوارپوش شیاردار پذیرایی", p: 3 },
  // blog
  { file: "blog-1.svg", w: 700, h: 460, label: "متریال کابینت آشپزخانه", p: 0 },
  { file: "blog-2.svg", w: 700, h: 460, label: "طراحی داخلی کمد دیواری", p: 1 },
  { file: "blog-3.svg", w: 700, h: 460, label: "ترندهای تی‌وی وال", p: 2 },
  { file: "blog-4.svg", w: 700, h: 460, label: "ایده‌های کافی بار", p: 3 },
  { file: "blog-5.svg", w: 700, h: 460, label: "کاور شوفاژ و بازدهی گرمایشی", p: 0 },
  { file: "blog-6.svg", w: 700, h: 460, label: "راهنمای دیوارپوش", p: 1 },
  // misc
  { file: "about-intro.svg", w: 760, h: 620, label: "درباره چوبینه", p: 1 },
  { file: "og-cover.svg", w: 1200, h: 630, label: "چوبینه - اجرای دکوراسیون داخلی با MDF", p: 0 }
];

targets.forEach(function (t) {
  var svg = panelSVG(t.w, t.h, t.label, t.p);
  fs.writeFileSync(path.join(OUT, t.file), svg, "utf8");
});

console.log("Generated " + targets.length + " placeholder images in " + OUT);
