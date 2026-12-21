// Redirect stubs for addresses the site no longer serves. Consumed by
// src/redirects.njk (FR-114, FR-136).
//
// 2026-12: the language root became the landing page and the content moved
// into two sections split by view: /{lang}/blog/{lead|dev}/… and
// /{lang}/projects/{lead|dev}/…. Every address of the previous layout — post,
// project, tag page and section index — answers with a stub that points at the
// new one, so external links and bookmarks keep working.
const contentModel = require("../../lib/content");
const { LANGS, VIEWS, VIEW_DIRS, sectionUrl, pageUrl, tagUrl, projectTagUrl } = contentModel;

// URL segment of a view in the previous layout: leader at the language root,
// dev under /dev/.
const OLD_VIEW_DIRS = { leader: "", dev: "dev/" };
const OLD_KIND_DIRS = { posts: "blog", projects: "projects" };

// Posts that once lived in the leader view at /{lang}/blog/{slug}/ before they
// moved to the dev view (SRS 1.7).
const movedPosts = [
  "container-image-consistency",
  "ephemeral-sidecar-podman-pods",
  "freebsd-desktop-vs-fedora",
  "gitlab-runner-podman-quadlets",
  "jira-api-automation",
  "kde-plasma-6-enterprise-hardware",
  "kvm-bridge-networking",
  "multi-queue-worker-rq-podman",
  "podman-vs-docker",
  "ssh-tunnels-containers",
  "telegram-bot-rq-valkey",
  "universal-container-dispatcher"
];

module.exports = () => {
  const { pages, tagPages, projectTagPages } = contentModel.load();
  const out = new Map();
  const add = (from, to) => {
    if (from !== to && !out.has(from)) out.set(from, to);
  };

  for (const lang of LANGS) {
    // Section indexes of the previous layout.
    add(`/${lang}/blog/`, sectionUrl("posts", "leader", lang));
    add(`/${lang}/projects/`, sectionUrl("projects", "leader", lang));
    add(`/${lang}/dev/`, sectionUrl("posts", "dev", lang));
    add(`/${lang}/dev/blog/`, sectionUrl("posts", "dev", lang));
    add(`/${lang}/dev/projects/`, sectionUrl("projects", "dev", lang));
    for (const slug of movedPosts) {
      add(`/${lang}/blog/${slug}/`, pageUrl("posts", "dev", lang, slug));
    }
  }
  for (const page of pages) {
    add(`/${page.lang}/${OLD_VIEW_DIRS[page.view]}${OLD_KIND_DIRS[page.kind]}/${page.slug}/`, page.url);
  }
  for (const tag of tagPages) {
    add(`/${tag.lang}/${OLD_VIEW_DIRS[tag.view]}tags/${tag.tag}/`, tagUrl(tag.view, tag.lang, tag.tag));
  }
  for (const tag of projectTagPages) {
    add(`/${tag.lang}/${OLD_VIEW_DIRS[tag.view]}projects/tags/${tag.tag}/`, projectTagUrl(tag.view, tag.lang, tag.tag));
  }
  // VIEWS and VIEW_DIRS are imported so a new view fails loudly here rather
  // than silently getting no stubs.
  if (VIEWS.some((view) => !(view in OLD_VIEW_DIRS) || !(view in VIEW_DIRS))) {
    throw new Error("redirects.js: неизвестный вид");
  }
  return [...out].map(([from, to]) => ({ from, to }));
};
