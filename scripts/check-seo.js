#!/usr/bin/env node
/* SEO self-check, run after every `eleventy` build.

   Requirement FR-117: SEO artefacts must always reflect the current content.
   The sitemap and feeds are generated from the same Eleventy collections that
   render the pages, so they cannot drift by construction; this script proves
   it for the built output and fails the build otherwise (locally and in CI).

   Checks: sitemap coverage (indexable pages in, noindex pages out), every
   sitemap URL resolves to a file, robots.txt references the sitemap, all six
   Atom feeds exist, every internal href resolves, titles are unique and every
   indexable page carries canonical/description/og:image, and every og:image is
   a real 1200×630 PNG in the build.

   Plus the article-specific metadata of FR-62, FR-63, FR-69 and FR-126: a post
   page declares `og:type=article` and `article:published_time`, its JSON-LD
   parses to an `Article` whose URL and image agree with the page, and it carries
   a `BreadcrumbList` ending on its own address.

   And FR-135: a page that describes the dev view itself must not call it by the
   name it had before SRS 1.15 — see the retired view names section below. */
"use strict";

const fs = require("fs");
const path = require("path");

const SITE = "_site";
const errors = [];

function walk(dir, out) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

function toUrlPath(file) {
  const rel = path.relative(SITE, file).split(path.sep).join("/");
  if (rel === "index.html") return "/";
  return "/" + rel.replace(/index\.html$/, "");
}

function stripHost(url) {
  return String(url || "").replace(/^https?:\/\/[^/]+/i, "");
}

function fileForPath(urlPath) {
  const rel = urlPath.replace(/^\//, "");
  const direct = path.join(SITE, rel);
  if (fs.existsSync(direct) && fs.statSync(direct).isFile()) return direct;
  const asDir = path.join(SITE, rel, "index.html");
  return fs.existsSync(asDir) ? asDir : null;
}

// Dimensions of a PNG, read from its IHDR chunk. og:image is a 1200×630 card by
// contract, and a wrong size is only visible in a social preview — so the build
// reads the header instead of trusting the meta tag next to it.
function pngSize(file) {
  const head = fs.readFileSync(file).subarray(0, 24);
  if (head.length < 24 || head[0] !== 0x89 || head.toString("latin1", 12, 16) !== "IHDR") return null;
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

const files = walk(SITE, []);
const htmlFiles = files.filter(f => f.endsWith(".html"));

// --- sitemap ---------------------------------------------------------------
const sitemapFile = path.join(SITE, "sitemap.xml");
if (!fs.existsSync(sitemapFile)) {
  errors.push("sitemap.xml отсутствует в сборке");
}
const sitemapPaths = new Set(
  (fs.existsSync(sitemapFile) ? fs.readFileSync(sitemapFile, "utf8") : "")
    .match(/<loc>[^<]+<\/loc>/g)
    ?.map(m => stripHost(m.replace(/<\/?loc>/g, ""))) || []
);
if (!sitemapPaths.size) errors.push("sitemap.xml не содержит ни одного <loc>");

// --- robots.txt ------------------------------------------------------------
const robotsFile = path.join(SITE, "robots.txt");
const robots = fs.existsSync(robotsFile) ? fs.readFileSync(robotsFile, "utf8") : "";
if (!/Sitemap:\s*https:\/\//i.test(robots)) {
  errors.push("robots.txt отсутствует или не содержит строку Sitemap:");
}

// --- per-page metadata -----------------------------------------------------
const titles = new Map();
const descriptions = new Map();
const noindexPaths = new Set();
const articlePaths = new Set();

// An article is a post page of either blog branch: /en/blog/lead/<slug>/ or
// /en/blog/dev/<slug>/. The branch index and the tag pages are not articles.
const isArticlePath = (urlPath) => /^\/[a-z]{2}\/blog\/(?:lead|dev)\/(?!tags\/)[^/]+\/$/.test(urlPath);

// FR-131: archive pages are frozen snapshots and screenshot wrappers of past
// site versions. A snapshot keeps the internal links of its own era, which the
// current build is not obliged to serve — that is what makes it a snapshot.
// The pages are noindex, sit outside the sitemap, feeds and collections
// (FR-132), so for /archive/ only the internal-link resolution is relaxed;
// every other check (noindex out of sitemap, JSON-LD parsing, robots.txt,
// feeds) applies to them in full, and noindex pages still fail if they leak
// into the sitemap.
const isArchivePath = (urlPath) => urlPath === "/archive" || urlPath.startsWith("/archive/");

// Every JSON-LD payload of a page, parsed. A template that emits broken JSON is
// a broken page, so a parse failure is an error and not a skipped check.
function structuredData(html, ownPath) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  return blocks.flatMap((m) => {
    try {
      return [JSON.parse(m[1])];
    } catch (error) {
      errors.push(`${ownPath}: JSON-LD не разбирается как JSON (${error.message})`);
      return [];
    }
  });
}

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, "utf8");
  const ownPath = toUrlPath(file);
  const noindex = /<meta\s+name="robots"[^>]*noindex/i.test(html);
  if (noindex) noindexPaths.add(ownPath);

  const canonical = stripHost((html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i) || [])[1]);
  const title = (html.match(/<title>([^<]*)<\/title>/i) || [])[1] || "";
  const description = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1] || "";
  const ogImage = (html.match(/<meta\s+property="og:image"\s+content="([^"]+)"/i) || [])[1] || "";
  const ogType = (html.match(/<meta\s+property="og:type"\s+content="([^"]*)"/i) || [])[1] || "";
  const published = (html.match(/<meta\s+property="article:published_time"\s+content="([^"]+)"/i) || [])[1] || "";
  // A redirect stub keeps an old address of a post, so the path
  // alone does not make a page an article: a noindex stub answers there instead
  // (FR-114), and it carries neither Open Graph nor structured data.
  const article = isArticlePath(ownPath) && !noindex;
  if (article) articlePaths.add(ownPath);

  if (sitemapPaths.has(ownPath) && noindex) {
    errors.push(`${ownPath}: noindex-страница присутствует в sitemap`);
  }

  if (!noindex) {
    if (!canonical) errors.push(`${ownPath}: нет canonical`);
    else if (!sitemapPaths.has(canonical)) errors.push(`${ownPath}: canonical ${canonical} отсутствует в sitemap`);
    if (description.trim().length < 10) errors.push(`${ownPath}: пустое или короткое meta description`);
    else if (descriptions.has(description)) errors.push(`${ownPath}: дублирующееся description (ещё у ${descriptions.get(description)})`);
    else descriptions.set(description, ownPath);
    if (!ogImage) errors.push(`${ownPath}: нет og:image`);
    else {
      const imageFile = fileForPath(stripHost(ogImage));
      if (!imageFile) errors.push(`${ownPath}: og:image ${ogImage} не найден в сборке`);
      else {
        const size = pngSize(imageFile);
        if (!size) errors.push(`${ownPath}: og:image ${ogImage} — не PNG, размер 1200×630 не подтверждён`);
        else if (size.width !== 1200 || size.height !== 630) {
          errors.push(`${ownPath}: og:image ${ogImage} — ${size.width}×${size.height}, ожидается 1200×630`);
        }
      }
    }
    if (!title.trim()) errors.push(`${ownPath}: пустой <title>`);
    else if (titles.has(title)) errors.push(`${ownPath}: дублирующийся title «${title}» (ещё у ${titles.get(title)})`);
    else titles.set(title, ownPath);
    // FR-62: only a post page is an article.
    if (article && ogType !== "article") errors.push(`${ownPath}: og:type «${ogType}» у статьи, ожидается article`);
    if (!article && ogType !== "website") errors.push(`${ownPath}: og:type «${ogType}», ожидается website`);
    // FR-62: og:locale:alternate exists exactly for the translations the page
    // actually has, so the social preview never offers a language that 404s.
    const ownLang = (ownPath.match(/^\/([a-z]{2})\//) || [])[1];
    const translatedLangs = [...html.matchAll(/<link\s+rel="alternate"\s+hreflang="([^"]+)"/g)]
      .map((m) => m[1])
      .filter((lang) => lang !== "x-default" && lang !== ownLang);
    const altLocales = [...html.matchAll(/<meta\s+property="og:locale:alternate"\s+content="([^"]+)"/g)];
    if (altLocales.length !== translatedLangs.length) {
      errors.push(
        `${ownPath}: og:locale:alternate ${altLocales.length}, а переводов ${translatedLangs.length}`
      );
    }
  }

  // --- structured data (FR-69, FR-126) --------------------------------------
  const blocks = structuredData(html, ownPath);
  const ldArticle = blocks.find((b) => b && b["@type"] === "Article");
  const ldBreadcrumbs = blocks.find((b) => b && b["@type"] === "BreadcrumbList");

  if (article) {
    if (!published) errors.push(`${ownPath}: нет article:published_time`);
    if (!ldArticle) {
      errors.push(`${ownPath}: нет JSON-LD Article`);
    } else {
      for (const field of ["headline", "description", "datePublished", "dateModified", "inLanguage", "url", "image"]) {
        if (!ldArticle[field]) errors.push(`${ownPath}: JSON-LD Article без «${field}»`);
      }
      if (!ldArticle.author || !ldArticle.author.name) errors.push(`${ownPath}: JSON-LD Article без автора`);
      if (!ldArticle.publisher || !ldArticle.publisher.name) errors.push(`${ownPath}: JSON-LD Article без publisher`);
      if (ldArticle.url && stripHost(ldArticle.url) !== ownPath) {
        errors.push(`${ownPath}: JSON-LD url ${ldArticle.url} ведёт не на эту страницу`);
      }
      if (ldArticle.image && !fileForPath(stripHost(ldArticle.image))) {
        errors.push(`${ownPath}: JSON-LD image ${ldArticle.image} не найден в сборке`);
      }
    }
    if (!ldBreadcrumbs) {
      errors.push(`${ownPath}: нет JSON-LD BreadcrumbList`);
    } else {
      const items = Array.isArray(ldBreadcrumbs.itemListElement) ? ldBreadcrumbs.itemListElement : [];
      const last = items[items.length - 1];
      if (items.length < 2) errors.push(`${ownPath}: BreadcrumbList короче двух элементов`);
      else if (!last || stripHost(last.item) !== ownPath) {
        errors.push(`${ownPath}: последняя крошка BreadcrumbList ведёт не на эту страницу`);
      }
    }
  }

  // --- internal links ------------------------------------------------------
  // FR-131: archive pages keep the routes of their era — see isArchivePath.
  if (!isArchivePath(ownPath)) {
    for (const m of html.matchAll(/href="([^"]+)"/g)) {
      const href = m[1].split("#")[0].split("?")[0];
      if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("data:")) continue;
      if (!href.startsWith("/")) continue; // relative hrefs are not used by the templates
      if (!fileForPath(stripHost(href))) errors.push(`${ownPath}: битая ссылка ${href}`);
    }
  }
}

// --- retired view names (FR-135) -------------------------------------------
// SRS 1.15 renamed the dev view to «Инженер» / Engineer / מהנדס. A label copied
// by hand instead of taken from the dictionary (FR-134) can keep the old name —
// that is how the JS-free root and 404 drifted. The gate is deliberately narrow:
// it reads only pages that describe the view itself (its home, blog index, tag
// indexes, and the root/404 that link to it), and only their <title>, meta
// description and view-switch text. Article and project prose is never read:
// there «разработчик» / developer / מפתח is a role of a person, and SRS 1.15
// left those words alone.
const RETIRED_VIEW_NAME = {
  ru: /разработчик/iu,
  en: /\bdeveloper\b/iu,
  // מפתח is both "developer" and "key"; the scope above is labels, where the
  // "key" reading does not occur. מפתחות (keys) is deliberately not matched.
  he: /מפתח(?:ים)?(?![א-ת])/u,
};

// A page that describes the dev view, not an article or a project inside it.
const isDevViewPage = (urlPath) =>
  /^\/(?:ru|en|he)\/(?:blog|projects)\/dev\/(?:$|tags\/[^/]+\/$)/.test(urlPath);

const textOf = (html) =>
  html.replace(/<[^>]*>/g, " ").replace(/&[a-z]+;/gi, " ").replace(/\s+/g, " ").trim();

function viewLabels(html, labels = []) {
  const add = (where, value) => {
    const stripped = value ? textOf(value) : "";
    if (stripped) labels.push({ where, value: stripped });
  };
  add("<title>", (html.match(/<title>([^<]*)<\/title>/i) || [])[1]);
  add("meta description", (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1]);
  add("og:title", (html.match(/<meta\s+property="og:title"\s+content="([^"]*)"/i) || [])[1]);
  add("og:description", (html.match(/<meta\s+property="og:description"\s+content="([^"]*)"/i) || [])[1]);
  // The view switch prints both view labels, so a rename has to reach it too.
  const viewSwitch = html.match(/<nav class="view-switch"[\s\S]*?<\/nav>/i);
  add("переключатель вида", viewSwitch && viewSwitch[0]);
  // Links to either view's home are the whole body of the JS-free root and 404.
  for (const m of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)) {
    const href = m[1].split("#")[0].split("?")[0];
    if (!/^\/(?:ru|en|he)\/(?:(?:blog|projects)\/(?:lead|dev)\/)?$/.test(href)) continue;
    add(`ссылка ${href}`, m[2]);
  }
  return labels;
}

let viewPages = 0;
for (const file of htmlFiles) {
  const ownPath = toUrlPath(file);
  const lang = (ownPath.match(/^\/(ru|en|he)\//) || [])[1];
  const servicePage = ownPath === "/" || ownPath === "/404.html";
  if (!servicePage && !(lang && isDevViewPage(ownPath))) continue;
  viewPages++;
  for (const { where, value } of viewLabels(fs.readFileSync(file, "utf8"))) {
    for (const [labelLang, pattern] of Object.entries(RETIRED_VIEW_NAME)) {
      // A dev page is checked against its own language; the root and 404 mix
      // all three languages and are checked against every list.
      if (lang && labelLang !== lang) continue;
      const hit = value.match(pattern);
      if (hit) errors.push(`${ownPath}: устаревшее имя вида «${hit[0]}» в ${where} (FR-135)`);
    }
  }
}

// --- covers (FR-63) --------------------------------------------------------
// Every PNG in the build must belong to a published article: a file left over
// from a preview build (or from a post that went back to a future date) is
// reachable even though nothing links to it.
const coverDir = path.join(SITE, "assets", "covers");
if (fs.existsSync(coverDir)) {
  const expectedCovers = new Set(
    [...articlePaths].map((articlePath) => {
      const parts = articlePath.split("/").filter(Boolean);
      return `${parts[parts.length - 1]}-${parts[0]}.png`;
    })
  );
  for (const file of fs.readdirSync(coverDir)) {
    if (!expectedCovers.has(file)) errors.push(`assets/covers/${file}: обложка без опубликованной статьи`);
  }
}

// --- sitemap URLs resolve --------------------------------------------------
for (const urlPath of sitemapPaths) {
  if (!fileForPath(urlPath)) errors.push(`sitemap: ${urlPath} не соответствует файлу сборки`);
}

// --- feeds -----------------------------------------------------------------
for (const lang of ["ru", "en", "he"]) {
  for (const dir of ["", "dev/"]) {
    const feed = path.join(SITE, lang, dir, "feed.xml");
    const rel = `${lang}/${dir}feed.xml`;
    if (!fs.existsSync(feed)) {
      errors.push(`нет Atom-ленты ${rel}`);
      continue;
    }
    const body = fs.readFileSync(feed, "utf8");
    if (!body.includes("</feed>")) errors.push(`${rel}: лента не завершена (</feed> отсутствует)`);
    if (!/<entry>/.test(body)) errors.push(`${rel}: лента не содержит записей`);
  }
}

// --- report ----------------------------------------------------------------
if (errors.length) {
  console.error(`SEO self-check: ${errors.length} проблема(и):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(
  `SEO self-check: ok — ${htmlFiles.length} страниц, ${sitemapPaths.size} URL в sitemap, ` +
  `${noindexPaths.size} noindex, ${articlePaths.size} статей с JSON-LD, 6 лент, ` +
  `${viewPages} страниц вида без устаревших подписей, все ссылки и метаданные целы.`
);