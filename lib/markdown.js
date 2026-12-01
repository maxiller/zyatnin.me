/* The single Markdown renderer of the build.

   Eleventy renders template Markdown with this instance (`setLibrary("md")`) and
   `lib/content.js` renders the language branches of content files with it, so a
   body looks the same whichever of the two produced it. */

const markdownIt = require("markdown-it");

// HTML passthrough is required: the article bodies are hand-written HTML in
// places (headings, pre/code blocks).
const md = markdownIt({ html: true, linkify: true, typographer: true });

// Fenced ```mermaid blocks get a class on their <pre> so the view stylesheets can
// drop the code-block chrome (dark background, border, padding) and let the
// drawn diagram sit directly on the page background. Marking happens at build
// time; rendering itself is done by the lazy mermaid loader in app.js.
const defaultFence = md.renderer.rules.fence;
md.renderer.rules.fence = function(tokens, idx, options, env, self) {
  const output = defaultFence
    ? defaultFence(tokens, idx, options, env, self)
    : self.renderToken(tokens, idx, options);
  const info = String(tokens[idx].info || "").trim().split(/\s+/)[0];
  return info === "mermaid" ? output.replace("<pre>", '<pre class="diagram-block">') : output;
};

// FR-130: a definition balloon. The author keeps the term in the running text
// and writes its definition on the same line:
//
//   SDD ({{SDD | spec-driven development, разработка от спецификации}})
//
// `{{term | definition}}` is the whole extension: no raw HTML and no
// JavaScript. It renders a focusable inline term with a floating balloon beside
// it; the views show the balloon on hover and on keyboard focus (CSS), and the
// definition stays in the HTML, announced through `aria-describedby`, so the
// meaning is reachable without a mouse and stays in the source for search
// engines and for readers who copy the text.
//
// The substitution works on the token stream rather than as an inline rule:
// most article bodies write their paragraphs as raw HTML (`<p>…</p>`), and a
// markdown-it inline rule never sees those lines — they are one html_block
// token. A core rule covers both, while code stays untouched: fenced and
// indented blocks, code spans and `<pre>`/`<code>` inside HTML are skipped.
const BALLOON = /\{\{\s*([^{}]+?)\s*\|\s*([^{}]+?)\s*\}\}/g;

// `<pre>` and `<code>` keep their content literally, as in a code block.
const CODE_REGION = /(<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>)/i;

md.core.ruler.push("definition-balloon", (state) => {
  const env = state.env || (state.env = {});

  // Ids only have to be unique inside one page, and `env` is one page's render.
  const expand = (text) =>
    text.replace(BALLOON, (match, term, definition) => {
      env.balloonCount = (env.balloonCount || 0) + 1;
      const id = `def-${env.balloonCount}`;
      // Term and definition are inline Markdown themselves (emphasis, `code`,
      // links), rendered with the page's environment so FR-128 still applies.
      return (
        `<span class="term" tabindex="0" aria-describedby="${id}">` +
        state.md.renderInline(term.trim(), env) +
        `<span class="term__balloon" role="tooltip" id="${id}">` +
        state.md.renderInline(definition.trim(), env) +
        "</span></span>"
      );
    });

  // Inside an HTML string, only the parts between code regions are expanded.
  const expandHtml = (html) =>
    html
      .split(CODE_REGION)
      .map((part, index) => (index % 2 ? part : expand(part)))
      .join("");

  const Token = state.Token;

  // Inline Markdown: a text token is escaped by the renderer, so the balloon
  // goes in as an `html_inline` token between the text tokens around it.
  const splitText = (text) => {
    const out = [];
    const re = new RegExp(BALLOON.source, "g");
    let last = 0;
    let match;
    while ((match = re.exec(text))) {
      if (match.index > last) {
        const before = new Token("text", "", 0);
        before.content = text.slice(last, match.index);
        out.push(before);
      }
      const balloon = new Token("html_inline", "", 0);
      balloon.content = expand(match[0]);
      out.push(balloon);
      last = match.index + match[0].length;
    }
    if (last < text.length) {
      const rest = new Token("text", "", 0);
      rest.content = text.slice(last);
      out.push(rest);
    }
    return out;
  };

  for (const token of state.tokens) {
    if (token.type === "inline") {
      const children = [];
      for (const child of token.children || []) {
        if (child.type === "html_inline" && child.content.includes("{{")) {
          child.content = expandHtml(child.content);
          children.push(child);
        } else if (child.type === "text" && child.content.includes("{{")) {
          children.push(...splitText(child.content));
        } else {
          children.push(child);
        }
      }
      token.children = children;
    } else if (token.type === "html_block") {
      if (token.content.includes("{{")) token.content = expandHtml(token.content);
    }
  }
});

// FR-128: an article may link to a page of the same site that this build does
// not publish yet — the next part of a series with a future date. While the
// target is missing from the build, the body keeps the link text and drops the
// anchor: no reader follows a link to a 404 and `check-seo` has no href to
// reject. The same URL, written once, becomes a link in the build where the
// target passes the publication gate — no edit to the article. The two sets come
// from the content model through the render environment:
// `md.render(body, { linkTargets: { known, published } })`.
//
// `known` is why a typo still fails: a URL that belongs to no page is not known
// and stays a link, so `check-seo` reports it.
md.core.ruler.push("gate-scheduled-links", (state) => {
  const targets = state.env && state.env.linkTargets;
  if (!targets || !targets.known) return;
  for (const token of state.tokens) {
    const children = token.children;
    if (!children) continue;
    // Backwards, because unwrapping a link removes its two tokens.
    for (let i = children.length - 1; i >= 0; i--) {
      if (children[i].type !== "link_open") continue;
      const href = children[i].attrGet("href") || "";
      // Only the route decides; an anchor or a query on the same page does not.
      const route = href.split("#")[0].split("?")[0];
      if (!targets.known.has(route) || targets.published.has(route)) continue;
      // Images and marks may live inside a link, so find the balanced close.
      let depth = 0;
      let close = -1;
      for (let j = i; j < children.length; j++) {
        if (children[j].type === "link_open") depth++;
        else if (children[j].type === "link_close" && --depth === 0) {
          close = j;
          break;
        }
      }
      if (close < 0) continue;
      children.splice(close, 1);
      children.splice(i, 1);
    }
  }
});

module.exports = md;
