// Redirect stubs for addresses the site no longer serves. Consumed by
// src/redirects.njk (FR-114, FR-136, FR-142).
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

// Posts merged into another post or removed when the blogs were shortened
// (FR-142): slug → slug of the post that covers the topic now, or null when
// none does and the address leads to the section index. Only posts that had
// been published are listed; every other removed file never had an address.
const mergedPosts = {
  leader: {
    "ai-agents-in-support": null,
    "project-based-hiring": "hiring-wide-requirements",
    "support-lead-ask-for-decisions": "support-lead-capacity-planning",
    "support-lead-facts-based-assessment": "support-lead-one-on-one",
    "support-lead-interaction-matrix": "support-lead-boundaries",
    "support-lead-kb-template": "support-lead-kcs-workflow",
    "support-lead-l3-escalation": "support-lead-triage-first-touch",
    "support-lead-management-status": "support-lead-capacity-planning",
    "support-lead-no-silent-sla": "support-lead-triage-first-touch",
    "support-lead-rhythm-40-percent": "support-lead-five-results",
    "support-lead-service-map-baseline": "support-lead-baseline-first",
    "support-lead-shift-left-pilot": "support-lead-kcs-workflow",
    "support-lead-year-roadmap": "support-lead-five-results"
  },
  dev: {
    "container-image-consistency": null,
    "ephemeral-sidecar-podman-pods": "ssh-tunnels-containers",
    "gitlab-runner-podman-quadlets": null,
    "jira-api-automation": "multi-queue-worker-rq-podman",
    "kde-plasma-6-enterprise-hardware": "freebsd-desktop-vs-fedora",
    "kvm-bridge-networking": null,
    "sdd-02-speckit-integration": "sdd-01-constitution-and-specs",
    "sdd-03-constitution-five-principles": "sdd-01-constitution-and-specs",
    "sdd-05-nine-module-specs": "sdd-06-spec-wave-postmortem",
    "sdd-07-plan-research-contract": "sdd-04-spec-for-one-log-line",
    "sdd-08-tasks-and-tdd": "sdd-04-spec-for-one-log-line",
    "sdd-09-analyze-findings": "sdd-04-spec-for-one-log-line",
    "sdd-11-emission-moves-to-functions": "sdd-10-empty-event-investigation",
    "sdd-12-converge-and-series-postmortem": "sdd-06-spec-wave-postmortem",
    "telegram-bot-rq-valkey": "multi-queue-worker-rq-podman",
    "universal-container-dispatcher": "multi-queue-worker-rq-podman"
  }
};

// Tag pages that lost their last post in the same cut. The stub exists only
// while the tag has no page: a new post with the tag brings the page back.
const emptiedTags = {
  leader: ["ai-agents", "l2"],
  dev: ["automation", "gitlab", "jira", "systemd", "telegram", "virtualization"]
};

// Current address of a post, following a merge if there was one.
const postUrl = (view, lang, slug) => {
  if (!(slug in mergedPosts[view])) return pageUrl("posts", view, lang, slug);
  const target = mergedPosts[view][slug];
  return target ? pageUrl("posts", view, lang, target) : sectionUrl("posts", view, lang);
};

module.exports = () => {
  const { pages, tagPages, projectTagPages } = contentModel.load();
  const out = new Map();
  const add = (from, to) => {
    if (from !== to && !out.has(from)) out.set(from, to);
  };

  for (const lang of LANGS) {
    // Section indexes of the previous layout. /{lang}/blog/ is a page again:
    // the choice between the two blog branches (FR-143).
    add(`/${lang}/projects/`, sectionUrl("projects", "leader", lang));
    add(`/${lang}/dev/`, sectionUrl("posts", "dev", lang));
    add(`/${lang}/dev/blog/`, sectionUrl("posts", "dev", lang));
    add(`/${lang}/dev/projects/`, sectionUrl("projects", "dev", lang));
    for (const slug of movedPosts) {
      add(`/${lang}/blog/${slug}/`, postUrl("dev", lang, slug));
    }
    for (const view of VIEWS) {
      for (const slug of Object.keys(mergedPosts[view])) {
        const to = postUrl(view, lang, slug);
        add(pageUrl("posts", view, lang, slug), to);
        add(`/${lang}/${OLD_VIEW_DIRS[view]}blog/${slug}/`, to);
      }
      for (const tag of emptiedTags[view]) {
        if (tagPages.some((t) => t.view === view && t.lang === lang && t.tag === tag)) continue;
        const to = sectionUrl("posts", view, lang);
        add(tagUrl(view, lang, tag), to);
        add(`/${lang}/${OLD_VIEW_DIRS[view]}tags/${tag}/`, to);
      }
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
