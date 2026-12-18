import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname } from "node:path";
const { render, pages, pathFor, seoFor, site } = await import("../dist-ssr/entry-server.js");
const template = readFileSync("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const head = (s, lang) => `<title>${esc(s.title)}</title>
    <meta name="description" content="${esc(s.description)}" />
    <link rel="canonical" href="${s.canonical}" />
    <link rel="alternate" hreflang="ar-QA" href="${s.alternates.ar}" />
    <link rel="alternate" hreflang="en-QA" href="${s.alternates.en}" />
    <link rel="alternate" hreflang="x-default" href="${s.alternates.ar}" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
    <meta property="og:type" content="${s.type}" />
    <meta property="og:locale:alternate" content="${lang === "ar" ? "en_US" : "ar_QA"}" />
    <meta property="og:image:alt" content="${esc(s.title)}" />${s.published ? `
    <meta property="article:published_time" content="${s.published}" />
    <meta property="article:author" content="${esc(s.author)}" />` : ""}
    <meta property="og:site_name" content="${site.brand}" />
    <meta property="og:locale" content="${lang === "ar" ? "ar_QA" : "en_US"}" />
    <meta property="og:title" content="${esc(s.title)}" />
    <meta property="og:description" content="${esc(s.description)}" />
    <meta property="og:url" content="${s.canonical}" />
    <meta property="og:image" content="${site.url}/og-image.jpg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta name="twitter:card" content="summary_large_image" />
    <script type="application/ld+json">${JSON.stringify(s.jsonLd).replace(/</g, "\\u003c")}</script>`;

const write = (file, html) => { mkdirSync(dirname(file), { recursive: true }); writeFileSync(file, html); };
const fill = (h, app, lang) => template
  .replace('<html lang="ar" dir="rtl">', `<html lang="${lang}" dir="${lang === "ar" ? "rtl" : "ltr"}">`)
  .replace("<!--seo-->", () => h).replace("<!--app-->", () => app);

const urls = [];
for (const lang of ["ar", "en"]) for (const page of pages) {
  const path = pathFor(lang, page);
  const s = seoFor(lang, page);
  // cleanUrls: /about -> about.html
  write(`dist${path === "/" ? "/index" : path}.html`, fill(head(s, lang), render(path), lang));
  urls.push(`  <url><loc>${s.canonical}</loc><lastmod>${new Date().toISOString().slice(0, 10)}</lastmod><xhtml:link rel="alternate" hreflang="ar-QA" href="${s.alternates.ar}"/><xhtml:link rel="alternate" hreflang="en-QA" href="${s.alternates.en}"/></url>`);
}
write("dist/404.html", fill('<title>الصفحة غير موجودة | FalaFilo</title>\n    <meta name="robots" content="noindex" />', render("/404"), "ar"));
write("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`);
write("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${site.url}/sitemap.xml\n`);
rmSync("dist-ssr", { recursive: true, force: true });
console.log(`prerendered ${urls.length} pages`);
