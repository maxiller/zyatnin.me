/* Content model: one file per page, three language branches inside it.

   A page — a post or a project — lives in exactly one file:

     content/posts/<slug>.md
     content/projects/<slug>.md

   The YAML front matter holds the metadata: the fields that are the same in every
   language (`slug`, `view`, post `date` and `tags`, project `order`/`status`/
   `icon`, optional `draft`/`updated`). Everything a translator can change lives in
   the `translations` bush with one branch per language, and the Markdown body
   after the front matter is cut into the same three branches by
   `<!-- lang:xx -->` markers:

     ---
     slug: container-image-consistency
     view: dev
     date: 2025-12-01
     tags: [containers, ci-cd]
     translations:
       ru: { title: "…", excerpt: "…" }
       en: { title: "…", excerpt: "…" }
       he: { title: "…", excerpt: "…" }
     ---

     <!-- lang:ru -->
     Russian body

     <!-- lang:en -->
     English body

     <!-- lang:he -->
     Hebrew body

   Writing a page once means a shared field cannot drift between languages: a
   project's `status` or a post's `tags` is edited in one place, and the shared
   `slug`/`view`/`date`/`order` exist once instead of three times. The three
   language branches stay mandatory — the build fails if one is missing.

   This module is the single source of truth for the model: it parses and
   validates the files, renders the Markdown, applies the publication gate and
   derives the URL of every page. `.eleventy.js` only wires the result into
   collections and `src/content-page.njk` renders the pages. */

const fs = require("node:fs");
const path = require("node:path");
const matter = require("gray-matter");
const md = require("./markdown");
const { isPublished } = require("./published");

const ROOT = path.join(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content");

const LANGS = ["ru", "en", "he"];
const VIEWS = ["leader", "dev"];

// URL segment of a view inside a language, and of a page kind inside a view.
const VIEW_DIRS = { leader: "lead/", dev: "dev/" };
const KIND_DIRS = { posts: "blog", projects: "projects" };

// The language root is the landing page; the content lives in two sections,
// each split into the two view branches (DR-07, DR-12):
//   /ru/blog/lead/x/, /ru/blog/dev/x/, /ru/projects/lead/x/, /ru/projects/dev/x/
// Derived from slug and view, so it cannot disagree with them.
const sectionUrl = (kind, view, lang) => `/${lang}/${KIND_DIRS[kind]}/${VIEW_DIRS[view]}`;
const pageUrl = (kind, view, lang, slug) => `${sectionUrl(kind, view, lang)}${slug}/`;

// Tag pages per section: a blog tag page lists posts, a project tag page lists
// projects. Both are built from the same tag vocabulary.
//   /ru/blog/lead/tags/x/, /ru/blog/dev/tags/x/          (FR-120)
//   /ru/projects/lead/tags/x/, /ru/projects/dev/tags/x/
const tagUrl = (view, lang, tag) => `${sectionUrl("posts", view, lang)}tags/${tag}/`;
const projectTagUrl = (view, lang, tag) => `${sectionUrl("projects", view, lang)}tags/${tag}/`;

const i18n = Object.fromEntries(
  LANGS.map((lang) => [lang, require(`../src/_data/i18n/${lang}.json`)])
);

// Metadata (shared by all languages) and translated fields of each page kind.
// `tags` is metadata for both kinds: a post and a project pick one to three keys
// from the same `tags.names` vocabulary, so the blog and the projects section
// share one tag cloud and a label never drifts between languages.
const KINDS = {
  posts: {
    metadata: { required: ["slug", "view", "date", "tags"], optional: ["draft", "updated", "series", "part"] },
    translated: { required: ["title", "excerpt"], optional: ["description"] },
  },
  projects: {
    metadata: { required: ["slug", "view", "order", "icon", "tags"], optional: ["status"] },
    translated: { required: ["title", "excerpt"], optional: ["points"] },
  },
};

const SECTION_MARKER = /^<!--\s*lang:([A-Za-z-]+)\s*-->[ \t]*$/gm;
const SLUG = /^[a-z0-9-]+$/;

// DR-18: a tag is a vocabulary key of the form [a-z0-9-]+, one to three per page,
// present in `tags.names` of every language. Posts and projects are checked the
// same way, which is what keeps the shared cloud honest.
function checkTags(tags, fail) {
  if (tags === undefined) return;
  if (!Array.isArray(tags) || tags.length < 1 || tags.length > 3) {
    fail("ожидается от 1 до 3 ключей меток в tags");
    return;
  }
  for (const tag of tags) {
    if (!SLUG.test(tag)) fail(`метка "${tag}" должна иметь вид [a-z0-9-]+`);
    for (const lang of LANGS) {
      const label = i18n[lang].tags.names[tag];
      if (!label) fail(`метка "${tag}" отсутствует в tags.names (${lang})`);
      // The cloud is a row of chips, so a label is one word or an abbreviation:
      // "Управление поддержкой" would wrap and read as a phrase.
      else if (/\s/.test(label)) {
        fail(`подпись метки "${tag}" в ${lang} — «${label}»: ожидается одно слово или аббревиатура`);
      }
    }
  }
}

// The Markdown body is one document per language, separated by the markers. Text
// before the first marker would belong to no language and is reported instead of
// silently dropped.
function splitBody(body) {
  const sections = {};
  const problems = [];
  const markers = [...body.matchAll(SECTION_MARKER)];
  const preamble = body.slice(0, markers.length ? markers[0].index : body.length).trim();
  if (preamble) {
    problems.push("текст перед первым маркером <!-- lang:xx --> не относится ни к одному языку");
  }
  markers.forEach((marker, i) => {
    const lang = marker[1].toLowerCase();
    if (!LANGS.includes(lang)) {
      problems.push(`неизвестный язык в маркере тела: "${marker[1]}" (ожидаются ${LANGS.join(", ")})`);
      return;
    }
    if (lang in sections) {
      problems.push(`ветвь тела "${lang}" повторяется`);
      return;
    }
    const start = marker.index + marker[0].length;
    const end = i + 1 < markers.length ? markers[i + 1].index : body.length;
    sections[lang] = body.slice(start, end).trim();
  });
  return { sections, problems };
}

function parsePage(kind, file, state) {
  const rel = path.relative(ROOT, file);
  const fail = (message) => state.errors.push(`${rel}: ${message}`);
  const spec = KINDS[kind];
  const { data, content } = matter(fs.readFileSync(file, "utf8"));

  // --- metadata: fields shared by every language ----------------------------
  // `translations` holds the language branches and is validated below.
  const knownMeta = [...spec.metadata.required, ...spec.metadata.optional, "translations"];
  for (const key of Object.keys(data)) {
    if (!knownMeta.includes(key)) {
      fail(`неизвестное поле метаданных "${key}" (допустимы: ${knownMeta.join(", ")})`);
    }
  }
  for (const key of spec.metadata.required) {
    if (data[key] === undefined || data[key] === null || data[key] === "") {
      fail(`нет обязательного поля метаданных "${key}"`);
    }
  }

  const slug = data.slug;
  if (typeof slug === "string" && !SLUG.test(slug)) {
    fail(`slug "${slug}" не соответствует шаблону [a-z0-9-]+`);
  }
  if (typeof slug === "string" && slug !== path.basename(file, ".md")) {
    fail(`slug "${slug}" не совпадает с именем файла`);
  }
  if (data.view !== undefined && !VIEWS.includes(data.view)) {
    fail(`view "${data.view}" — ожидается leader или dev`);
  }

  checkTags(data.tags, fail);

  if (kind === "posts") {
    // FR-123: a post cannot be scheduled without a usable date, and failing the
    // build is the only signal a static site can give.
    const time = new Date(data.date).getTime();
    if (data.date !== undefined && isNaN(time)) {
      fail(`date "${data.date}" не разбирается как дата (ожидается YYYY-MM-DD)`);
    }
  }

  // A series is a vocabulary key (`series.names` in i18n) plus a part number:
  // both or neither, a part is taken once per series, and a series lives in one
  // view, so its parts can link to each other without crossing frames.
  if (kind === "posts" && (data.series !== undefined || data.part !== undefined)) {
    if (data.series === undefined || data.part === undefined) {
      fail("series и part задаются вместе");
    } else if (!SLUG.test(String(data.series))) {
      fail(`series "${data.series}" должна иметь вид [a-z0-9-]+`);
    } else {
      for (const lang of LANGS) {
        if (!(i18n[lang].series && i18n[lang].series.names && i18n[lang].series.names[data.series])) {
          fail(`серия "${data.series}" отсутствует в series.names (${lang})`);
        }
      }
      if (!Number.isInteger(data.part) || data.part < 1) {
        fail(`part "${data.part}" должен быть целым числом больше нуля`);
      } else {
        const key = `${data.series}#${data.part}`;
        if (state.parts.has(key)) fail(`часть ${data.part} серии "${data.series}" уже занята "${state.parts.get(key)}"`);
        else state.parts.set(key, slug);
      }
      const view = state.seriesViews.get(data.series);
      if (view && view !== data.view) fail(`серия "${data.series}" уже живёт в виде ${view}`);
      else state.seriesViews.set(data.series, data.view);
    }
  }

  if (kind === "projects") {
    if (data.order !== undefined) {
      if (!Number.isInteger(data.order) || data.order < 1) {
        fail(`order "${data.order}" должен быть целым числом больше нуля`);
      } else if (state.orders.has(data.order)) {
        fail(`order ${data.order} уже занят проектом "${state.orders.get(data.order)}"`);
      } else {
        state.orders.set(data.order, slug);
      }
    }
    if (data.status !== undefined && !["done", "in_progress"].includes(data.status)) {
      fail(`status "${data.status}" — ожидается done или in_progress`);
    }
  }

  // --- translations: the three language branches ----------------------------
  const translations = data.translations;
  if (!translations || typeof translations !== "object") {
    fail("нет куста translations с тремя языковыми ветвями");
  } else {
    for (const key of Object.keys(translations)) {
      if (!LANGS.includes(key)) {
        fail(`лишняя ветвь translations."${key}" (ожидаются ${LANGS.join(", ")})`);
      }
    }
    for (const lang of LANGS) {
      const branch = translations[lang];
      if (!branch || typeof branch !== "object") {
        fail(`в translations нет ветви "${lang}"`);
        continue;
      }
      const known = [...spec.translated.required, ...spec.translated.optional];
      for (const key of Object.keys(branch)) {
        if (!known.includes(key)) fail(`неизвестное поле перевода "${lang}.${key}"`);
      }
      for (const key of spec.translated.required) {
        if (branch[key] === undefined || branch[key] === null || branch[key] === "") {
          fail(`нет обязательного поля перевода "${lang}.${key}"`);
        }
      }
    }
  }

  // --- body: one Markdown branch per language -------------------------------
  const { sections, problems } = splitBody(content);
  for (const problem of problems) fail(problem);
  for (const lang of LANGS) {
    if (!(lang in sections)) {
      fail(`нет ветви тела для языка "${lang}" (ожидается маркер <!-- lang:${lang} -->)`);
    }
  }

  // --- per-language field rules ---------------------------------------------
  for (const lang of LANGS) {
    const branch = (translations && translations[lang]) || {};
    const where = `translations.${lang}`;
    // DR-08: the excerpt is the card text and the meta description.
    if (kind === "posts" && typeof branch.excerpt === "string") {
      const length = [...branch.excerpt].length;
      if (length < 40 || length > 200) {
        fail(`${where}.excerpt: ${length} символов, допустимо 40–200`);
      }
    }
    if (kind === "projects" && branch.points !== undefined) {
      const points = branch.points;
      if (!Array.isArray(points) || points.some((item) => typeof item !== "string" || !item.trim())) {
        fail(`${where}.points: ожидается массив непустых строк`);
      }
    }
  }

  const shared = {
    kind,
    slug,
    view: data.view,
    date: data.date,
    updated: data.updated,
    order: data.order,
    status: data.status,
    icon: data.icon,
    series: data.series,
    part: data.part,
    inputPath: rel,
  };

  // An unpublished post has no page and no collection entry at all, so it cannot
  // leak into a list, tag page, feed or sitemap (FR-89, FR-123). The descriptor
  // is returned anyway: `linkTargets` needs to know that the URL exists in the
  // content, just not in this build (FR-128).
  return {
    ...shared,
    published: kind === "posts" ? isPublished({ date: data.date, draft: data.draft }) : true,
    tags: data.tags,
    translations: translations && typeof translations === "object" ? translations : {},
    bodies: sections,
  };
}

// One page object per (content file × language): everything a template needs.
// Rendering waits until the whole set is known, because a body may link to a
// page that only a later build will publish (FR-128).
function toPages(descriptor, targets) {
  if (!descriptor.published) return [];
  const { translations, bodies, published, tags, ...shared } = descriptor;
  return LANGS.map((lang) => {
    const branch = translations[lang] || {};
    return {
      ...shared,
      lang,
      url: pageUrl(descriptor.kind, descriptor.view, lang, descriptor.slug),
      title: branch.title,
      excerpt: branch.excerpt,
      description: branch.description,
      // FR-63: the cover is not stored in the content — like `layout` and the
      // URL, its path follows from `slug` and language. `covers/<slug>-<lang>.svg`
      // is the committed source; the PNG is rendered from it at build time.
      cover: descriptor.kind === "posts" ? `/assets/covers/${descriptor.slug}-${lang}.png` : undefined,
      // Tags are vocabulary keys, shared by both kinds and all languages.
      tags,
      points: branch.points,
      body: md.render(bodies[lang] || "", { linkTargets: targets }),
    };
  });
}

// FR-128: two sets of internal routes. `known` holds every page and tag page the
// content defines, published or not; `published` holds the ones this build
// really writes. `lib/markdown.js` drops the anchor of a link whose route is
// known but not published, and keeps it otherwise.
function linkTargets(descriptors) {
  const known = new Set();
  const published = new Set();
  for (const descriptor of descriptors) {
    for (const lang of LANGS) {
      const url = pageUrl(descriptor.kind, descriptor.view, lang, descriptor.slug);
      known.add(url);
      if (descriptor.published) published.add(url);
      // Every page kind gets its tag pages: a post a blog tag page, a project
      // a project tag page. Both link to the page that lists their section.
      if (!Array.isArray(descriptor.tags)) continue;
      for (const tag of descriptor.tags) {
        const tagPageUrl =
          descriptor.kind === "projects"
            ? projectTagUrl(descriptor.view, lang, tag)
            : tagUrl(descriptor.view, lang, tag);
        known.add(tagPageUrl);
        if (descriptor.published) published.add(tagPageUrl);
      }
    }
  }
  return { known, published };
}

// Series navigation: every page of a series gets the list of its published
// parts in its language, and the total number of parts the content defines, so
// "part 3 of 12" holds before the later parts are out. An unpublished part is
// not listed: there is no page to link to yet.
function attachSeries(descriptors, pages) {
  const totals = new Map();
  for (const d of descriptors) {
    if (d.kind === "posts" && d.series) totals.set(d.series, (totals.get(d.series) || 0) + 1);
  }
  for (const page of pages) {
    if (page.kind !== "posts" || !page.series) continue;
    const parts = pages
      .filter((other) => other.kind === "posts" && other.series === page.series && other.lang === page.lang)
      .sort((a, b) => a.part - b.part)
      .map((other) => ({ part: other.part, title: other.title, url: other.url, current: other.url === page.url }));
    page.seriesNav = {
      name: i18n[page.lang].series.names[page.series],
      total: totals.get(page.series),
      parts,
    };
  }
}

function readKind(kind, state) {
  const dir = path.join(CONTENT_DIR, kind);
  if (!fs.existsSync(dir)) {
    state.errors.push(`content/${kind}: каталог не найден`);
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith(".md"))
    .sort()
    .map((name) => parsePage(kind, path.join(dir, name), state));
}

// Re-read on every call so `eleventy --serve` picks up edits to content files
// without restarting the process.
function load() {
  const state = { errors: [], orders: new Map(), parts: new Map(), seriesViews: new Map() };
  const descriptors = [...readKind("posts", state), ...readKind("projects", state)];
  const targets = linkTargets(descriptors);
  const pages = descriptors.flatMap((descriptor) => toPages(descriptor, targets));
  attachSeries(descriptors, pages);

  // One tag page per (kind × language × view × tag used by a published page): a
  // tag label must always lead to a page that lists the pages carrying it — the
  // blog for posts (FR-119, FR-120), the projects section for projects.
  const collectTagPages = (kind) => {
    const out = [];
    for (const lang of LANGS) {
      for (const view of VIEWS) {
        const used = new Set(
          pages
            .filter((page) => page.kind === kind && page.lang === lang && page.view === view)
            .flatMap((page) => page.tags || [])
        );
        for (const tag of [...used].sort()) {
          out.push({
            kind,
            lang,
            view,
            tag,
            url: kind === "projects" ? projectTagUrl(view, lang, tag) : tagUrl(view, lang, tag),
            label: i18n[lang].tags.names[tag],
          });
        }
      }
    }
    return out;
  };
  const tagPages = collectTagPages("posts");
  const projectTagPages = collectTagPages("projects");

  if (state.errors.length) {
    throw new Error(
      `Content model: ${state.errors.length} проблема(и):\n  - ${state.errors.join("\n  - ")}`
    );
  }
  return { pages, tagPages, projectTagPages };
}

module.exports = { LANGS, VIEWS, VIEW_DIRS, sectionUrl, pageUrl, tagUrl, projectTagUrl, load };
