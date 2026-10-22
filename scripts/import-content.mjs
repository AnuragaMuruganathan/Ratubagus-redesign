// Imports posts, pages and media from the live ratubagus.com WordPress site.
// Content is scraped from the rendered pages (the REST API only exposes raw Divi shortcodes)
// and normalised into typed blocks. Run with: node scripts/import-content.mjs
import * as cheerio from "cheerio";
import fs from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://ratubagus.com";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const CONTENT_DIR = path.join(ROOT, "content");
const MEDIA_DIR = path.join(ROOT, "public", "media");

// WordPress category slug -> new route segment
const CATEGORY_MAP = {
  "our-shaking-practice": "shaking-practice",
  "the-ashram": "the-ashram",
  "shaking-near-you": "shaking-near-you",
  "shake-days": "shake-days",
  retreats: "retreats",
  "ratu-bagus-and-his-work": "ratu-bagus",
  "news-and-blog": "news",
};

const PAGES = [
  { slug: "a-message-from-ratu", url: "/a-message-from-ratu/" },
  { slug: "contact", url: "/contact-us/" },
  { slug: "terms-and-conditions", url: "/terms-and-conditions/" },
  { slug: "cookie-policy", url: "/cookie-policy-eu/" },
  { slug: "accessibility", url: "/accessibility/" },
  { slug: "privacy-policy", url: "/privacy-policy/" },
  { slug: "shaking-near-you-page", url: "/shaking-near-you/" },
  { slug: "zoom-shake", url: "/osrb-global-zoom-shake/" },
];

// Extra brand + hero assets used by the redesign that may not appear inside posts
const EXTRA_MEDIA = [
  "2025/04/Ratu-Bagus-logo.png",
  "2025/11/Logo-Koperasi-Giri-Murti.png",
  "2025/11/Ratu-smile.jpg",
  "2025/04/Ratu-Bagus-header-2.jpg",
  "2025/04/Ratu-Bagus-header-3.jpg",
  "2025/11/Mount-Agung.jpg",
  "2025/11/Ratu-in-front-cocos-tree.jpg",
  "2025/10/Ratu-on-couch.jpg",
  "2025/11/Ashram-gate.jpg",
  "2025/11/DSCN8995-S-1600x566-1.jpg",
  "2025/11/Ratu-for-Tirtha.jpg",
  "2025/11/Food-in-restaurant.jpg",
  "2025/11/Barong-2.jpg",
  "2025/11/Barong-temple.jpg",
  "2025/11/praying-Buddha.jpg",
  "2025/11/Ratu-in-Taman.jpg",
  "2025/04/How-to-visit.jpg",
  "2025/04/Video-overlay.jpg",
  "2025/04/Bio-Energy-Meditation-600.jpg",
  "2025/06/Smiling-group.jpg",
  "2025/06/Group-shake.jpg",
  "2025/06/The-Ashram-in-Bali.jpg",
  "2025/07/Water.jpg",
  "2025/07/Tower.jpg",
  "2025/07/Contact.jpg",
  "2025/07/Lotus-2.jpg",
  "2025/10/251029-Account_details_PT_Taman_Telaga_Mas_for_visitors_V2.1.pdf",
];

const mediaQueue = new Set();
const postRoutes = new Map(); // old path -> new path

async function fetchText(url, tries = 3) {
  for (let i = 0; i < tries; i++) {
    try {
      const res = await fetch(url, { headers: { "User-Agent": "Mozilla/5.0 (content-import)" } });
      if (!res.ok) throw new Error(`${res.status} ${url}`);
      return await res.text();
    } catch (err) {
      if (i === tries - 1) throw err;
      await new Promise((r) => setTimeout(r, 800 * (i + 1)));
    }
  }
}

const fetchJson = async (url) => JSON.parse(await fetchText(url));

function decode(str = "") {
  return cheerio.load(`<div>${str}</div>`)("div").text().replace(/\s+/g, " ").trim();
}

/** Strip size suffixes (-600x400) so we always grab the original upload. */
function toOriginalUpload(src) {
  const m = src.match(/\/wp-content\/uploads\/(.+)$/);
  if (!m) return null;
  const rel = m[1].split("?")[0].replace(/-\d+x\d+(\.\w+)$/, "$1");
  return rel;
}

function localMedia(src) {
  const rel = toOriginalUpload(src);
  if (!rel) return src;
  mediaQueue.add(rel);
  return `/media/${rel}`;
}

function rewriteHref(href = "") {
  if (!href) return href;
  if (href.startsWith("mailto:") || href.startsWith("tel:")) return href;
  if (href.includes("/wp-content/uploads/")) return localMedia(href);
  try {
    const u = new URL(href, ORIGIN);
    if (u.hostname.replace(/^www\./, "") !== "ratubagus.com") return href;
    let p = u.pathname.replace(/^\/(es|fr|de|nl|it|id|ru)\//, "/");
    const cat = p.match(/^\/category\/(?:[^/]+\/)*([^/]+)\/?$/);
    if (cat) return `/${CATEGORY_MAP[cat[1]] ?? ""}`;
    const post = p.match(/^\/([^/]+)\/([^/]+)\/?$/);
    if (post) {
      const [, cat2, slug] = post;
      if (CATEGORY_MAP[cat2]) return `/${CATEGORY_MAP[cat2]}/${slug}`;
      if (cat2 === "featured") return `/news/${slug}`;
    }
    if (p === "/contact-us/") return "/contact";
    if (p === "/cookie-policy-eu/") return "/cookie-policy";
    if (p === "/osrb-global-zoom-shake/") return "/shaking-near-you/shaking-on-zoom";
    return p.replace(/\/$/, "") || "/";
  } catch {
    return href;
  }
}

/** Keep only safe inline markup: links, emphasis, line breaks. */
function inlineHtml($, el) {
  const clone = $(el).clone();
  clone.find("script,style,noscript").remove();
  clone.find("*").each((_, node) => {
    const $n = $(node);
    const tag = node.tagName?.toLowerCase();
    if (tag === "a") {
      const href = rewriteHref($n.attr("href"));
      const attrs = Object.keys(node.attribs || {});
      attrs.forEach((a) => $n.removeAttr(a));
      if (href) $n.attr("href", href);
    } else if (["strong", "b", "em", "i", "br"].includes(tag)) {
      Object.keys(node.attribs || {}).forEach((a) => $n.removeAttr(a));
    } else if (tag === "img") {
      $n.remove();
    } else {
      $n.replaceWith($n.contents());
    }
  });
  return clone
    .html()
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .replace(/(<br\s*\/?>\s*)+$/i, "")
    .replace(/^(\s*<br\s*\/?>)+/i, "")
    .trim();
}

function imageBlock($, img) {
  const $img = $(img);
  const src = $img.attr("src") || $img.attr("data-src");
  if (!src || !src.includes("/wp-content/uploads/")) return null;
  return {
    type: "image",
    src: localMedia(src),
    alt: $img.attr("alt") || "",
    width: Number($img.attr("width")) || undefined,
    height: Number($img.attr("height")) || undefined,
  };
}

function videoBlock(src = "") {
  const yt = src.match(/(?:youtube(?:-nocookie)?\.com\/embed\/|youtu\.be\/|v=)([\w-]{11})/);
  if (yt) return { type: "video", provider: "youtube", id: yt[1] };
  const vm = src.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return { type: "video", provider: "vimeo", id: vm[1] };
  return null;
}

function walkRich($, root, blocks) {
  $(root)
    .children()
    .each((_, el) => {
      const tag = el.tagName?.toLowerCase();
      const $el = $(el);
      if (/^h[1-6]$/.test(tag)) {
        const text = decode($el.text());
        if (text) blocks.push({ type: "heading", level: Math.min(Math.max(Number(tag[1]), 2), 4), text });
      } else if (tag === "ul" || tag === "ol") {
        const items = $el
          .children("li")
          .map((__, li) => inlineHtml($, li))
          .get()
          .filter(Boolean);
        if (items.length) blocks.push({ type: "list", ordered: tag === "ol", items });
      } else if (tag === "blockquote") {
        const text = inlineHtml($, el);
        if (text) blocks.push({ type: "quote", html: text });
      } else if (tag === "table") {
        const rows = $el
          .find("tr")
          .map((__, tr) => [
            $(tr)
              .children("td,th")
              .map((___, c) => inlineHtml($, c))
              .get(),
          ])
          .get();
        if (rows.length) blocks.push({ type: "table", head: $el.find("th").length > 0, rows });
      } else if (tag === "iframe") {
        const v = videoBlock($el.attr("src"));
        if (v) blocks.push(v);
        else if (($el.attr("src") || "").includes("google.com/maps")) blocks.push({ type: "map", src: $el.attr("src") });
      } else if (tag === "audio") {
        const src = $el.attr("src") || $el.find("source").attr("src");
        if (src) blocks.push({ type: "audio", src: localMedia(src) });
      } else if (tag === "div" || tag === "figure" || tag === "section" || tag === "span") {
        walkRich($, el, blocks);
      } else if (tag === "p" || tag === "pre" || tag === "address") {
        $el.find("img").each((__, img) => {
          const b = imageBlock($, img);
          if (b) blocks.push(b);
        });
        $el.find("iframe").each((__, f) => {
          const v = videoBlock($(f).attr("src"));
          if (v) blocks.push(v);
        });
        $el.find("audio").each((__, a) => {
          const src = $(a).attr("src") || $(a).find("source").attr("src");
          if (src) blocks.push({ type: "audio", src: localMedia(src) });
        });
        const html = inlineHtml($, el);
        if (decode(html)) blocks.push({ type: "text", html });
      } else if (tag === "img") {
        const b = imageBlock($, el);
        if (b) blocks.push(b);
      }
    });
}

function extractModules($, root) {
  const blocks = [];
  const modules = $(root)
    .find(".et_pb_module")
    .filter((_, el) => {
      const cls = $(el).attr("class") || "";
      if (/_tb_(header|footer|body)\b/.test(cls)) return false;
      return $(el).parents(".et_pb_module").filter((__, p) => !/_tb_body\b/.test($(p).attr("class") || "")).length === 0;
    });

  modules.each((_, mod) => {
    const $m = $(mod);
    const cls = $m.attr("class") || "";
    if (cls.includes("et_pb_text") || cls.includes("et_pb_code")) {
      const inner = $m.find(".et_pb_text_inner, .et_pb_code_inner").first();
      walkRich($, inner.length ? inner : $m, blocks);
    } else if (cls.includes("dvmd_table_maker")) {
      const rows = $m
        .find('[role="row"]')
        .map((__, r) => [
          $(r)
            .find(".dvmd_tm_cdata")
            .map((___, c) => inlineHtml($, c))
            .get(),
        ])
        .get();
      const head = $m.find('[role="columnheader"]').length > 0;
      if (rows.length) blocks.push({ type: "table", head, rows });
    } else if (cls.includes("et_pb_image")) {
      const img = $m.find("img").first();
      const b = img.length ? imageBlock($, img) : null;
      if (b) blocks.push(b);
    } else if (cls.includes("et_pb_video")) {
      const src = $m.find("iframe").attr("src") || $m.find("iframe").attr("data-src") || $m.find("source").attr("src");
      const v = videoBlock(src);
      if (v) blocks.push(v);
    } else if (cls.includes("et_pb_audio")) {
      const src = $m.find("audio").attr("src") || $m.find("source").attr("src");
      const title = decode($m.find("h2,h3,h4").first().text());
      if (src) blocks.push({ type: "audio", src: localMedia(src), title });
    } else if (cls.includes("et_pb_button")) {
      const a = $m.is("a") ? $m : $m.find("a").first();
      const label = decode(a.text());
      if (label) blocks.push({ type: "button", href: rewriteHref(a.attr("href")), label });
    } else if (cls.includes("et_pb_blurb")) {
      const img = $m.find("img").first();
      const b = img.length ? imageBlock($, img) : null;
      if (b) blocks.push(b);
      const title = decode($m.find(".et_pb_module_header").text());
      if (title) blocks.push({ type: "heading", level: 3, text: title });
      walkRich($, $m.find(".et_pb_blurb_description").first(), blocks);
    } else if (cls.includes("et_pb_toggle") || cls.includes("et_pb_accordion")) {
      $m.find(".et_pb_toggle").addBack(".et_pb_toggle").each((__, t) => {
        const title = decode($(t).find(".et_pb_toggle_title").first().text());
        if (title) blocks.push({ type: "heading", level: 3, text: title });
        walkRich($, $(t).find(".et_pb_toggle_content").first(), blocks);
      });
    } else if (cls.includes("et_pb_map")) {
      const addr = $m.find("[data-address]").attr("data-address") || "";
      blocks.push({ type: "map", address: addr });
    } else if (cls.includes("et_pb_heading")) {
      const text = decode($m.text());
      if (text) blocks.push({ type: "heading", level: 2, text });
    } else if (cls.includes("et_pb_gallery")) {
      $m.find("img").each((__, img) => {
        const b = imageBlock($, img);
        if (b) blocks.push(b);
      });
    }
  });

  // Plain iframes outside Divi modules (e.g. Google Maps / YouTube in raw HTML)
  return dedupe(blocks);
}

function dedupe(blocks) {
  const out = [];
  const seen = new Set();
  for (const b of blocks) {
    const key = b.type === "image" ? `img:${b.src}` : b.type === "video" ? `vid:${b.id}` : null;
    if (key) {
      if (seen.has(key)) continue;
      seen.add(key);
    }
    out.push(b);
  }
  return out;
}

async function pool(items, size, fn) {
  const results = [];
  let i = 0;
  await Promise.all(
    Array.from({ length: size }, async () => {
      while (i < items.length) {
        const idx = i++;
        results[idx] = await fn(items[idx], idx);
      }
    }),
  );
  return results;
}

async function downloadMedia() {
  const list = [...mediaQueue];
  let ok = 0;
  const failed = [];
  await pool(list, 8, async (rel) => {
    const dest = path.join(MEDIA_DIR, ...rel.split("/"));
    try {
      await fs.access(dest);
      ok++;
      return;
    } catch {}
    try {
      const res = await fetch(`${ORIGIN}/wp-content/uploads/${rel}`);
      if (!res.ok) throw new Error(String(res.status));
      await fs.mkdir(path.dirname(dest), { recursive: true });
      await fs.writeFile(dest, Buffer.from(await res.arrayBuffer()));
      ok++;
    } catch (err) {
      failed.push(`${rel} (${err.message})`);
    }
  });
  console.log(`media: ${ok}/${list.length} available`);
  if (failed.length) console.log("media failures:\n  " + failed.join("\n  "));
}

async function main() {
  await fs.mkdir(path.join(CONTENT_DIR, "posts"), { recursive: true });
  await fs.mkdir(path.join(CONTENT_DIR, "pages"), { recursive: true });

  const cats = await fetchJson(`${ORIGIN}/wp-json/wp/v2/categories?per_page=100`);
  const catById = Object.fromEntries(cats.map((c) => [c.id, c.slug]));
  const posts = await fetchJson(
    `${ORIGIN}/wp-json/wp/v2/posts?per_page=100&_fields=id,slug,link,title,categories,featured_media,date,excerpt`,
  );
  const media = [
    ...(await fetchJson(`${ORIGIN}/wp-json/wp/v2/media?per_page=100&page=1&_fields=id,source_url`)),
    ...(await fetchJson(`${ORIGIN}/wp-json/wp/v2/media?per_page=100&page=2&_fields=id,source_url`).catch(() => [])),
  ];
  const mediaById = Object.fromEntries(media.map((m) => [m.id, m.source_url]));

  // Category intros
  const categories = [];
  for (const [wpSlug, route] of Object.entries(CATEGORY_MAP)) {
    const html = await fetchText(`${ORIGIN}/category/${wpSlug}/`).catch(() => null);
    const c = cats.find((x) => x.slug === wpSlug);
    let title = c?.name ?? route;
    let intro = [];
    if (html) {
      const $ = cheerio.load(html);
      const h1 = decode($("#et-main-area h1").first().text());
      if (h1) title = h1;
      $("#et-main-area .et_pb_text_inner")
        .slice(0, 3)
        .each((_, el) => {
          $(el)
            .find("p")
            .each((__, p) => {
              const t = inlineHtml($, p);
              if (decode(t) && !t.includes("/terms-and-conditions")) intro.push(t);
            });
        });
    }
    categories.push({ wpSlug, route, title, intro, count: c?.count ?? 0 });
  }
  await fs.writeFile(path.join(CONTENT_DIR, "categories.json"), JSON.stringify(categories, null, 2));

  // Posts
  const index = [];
  await pool(posts, 5, async (p) => {
    const wpCats = p.categories.map((id) => catById[id]).filter(Boolean);
    const primary = wpCats.find((s) => CATEGORY_MAP[s]);
    const route = primary ? CATEGORY_MAP[primary] : "news";
    const html = await fetchText(p.link);
    const $ = cheerio.load(html);
    const root = $(".et_pb_post_content_0_tb_body").first();
    const blocks = extractModules($, root.length ? root : $("#et-main-area"));
    const featured = mediaById[p.featured_media];
    const image = featured ? localMedia(featured) : blocks.find((b) => b.type === "image")?.src ?? null;
    const subtitle = decode($(".et_pb_text_1_tb_body").text()) || decode($(".et_pb_text_0_tb_body").text());
    let excerpt = decode(p.excerpt?.rendered ?? "").replace(/\[[^\]]*\]/g, "").trim();
    if (!excerpt || excerpt.length < 10) {
      const firstText = blocks.find((b) => b.type === "text");
      excerpt = firstText ? decode(firstText.html) : "";
    }
    if (excerpt.length > 180) excerpt = excerpt.slice(0, 177).replace(/\s+\S*$/, "") + "…";

    const post = {
      slug: p.slug,
      category: route,
      featured: wpCats.includes("featured"),
      title: decode(p.title.rendered),
      subtitle,
      date: p.date,
      excerpt,
      image,
      blocks,
    };
    const oldPath = new URL(p.link).pathname.replace(/\/$/, "");
    postRoutes.set(oldPath, `/${route}/${p.slug}`);
    await fs.writeFile(path.join(CONTENT_DIR, "posts", `${p.slug}.json`), JSON.stringify(post, null, 2));
    index.push({ slug: post.slug, category: route, title: post.title, excerpt: post.excerpt, image, date: post.date, featured: post.featured });
    console.log(`post: ${route}/${p.slug} (${blocks.length} blocks)`);
  });
  index.sort((a, b) => a.title.localeCompare(b.title));
  await fs.writeFile(path.join(CONTENT_DIR, "posts-index.json"), JSON.stringify(index, null, 2));

  // Standalone pages
  for (const pg of PAGES) {
    const html = await fetchText(`${ORIGIN}${pg.url}`).catch(() => null);
    if (!html) {
      console.log(`page missing: ${pg.url}`);
      continue;
    }
    const $ = cheerio.load(html);
    const title = decode($("#et-main-area h1").first().text()) || decode($("title").text().split("|")[0]);
    const root = $(".et_pb_post_content_0_tb_body").first();
    let blocks = extractModules($, root.length ? root : $("#et-main-area"));
    if (!blocks.length) {
      // Plain (non-Divi) WordPress page
      walkRich($, $("#et-main-area .entry-content").first(), blocks);
      blocks = blocks
        .map((b) => (b.type === "text" ? { ...b, html: b.html.replace(/^<strong>Suggested text:\s*<\/strong>\s*|^Suggested text:\s*/i, "") } : b))
        .filter((b) => b.type !== "text" || decode(b.html));
    }
    await fs.writeFile(path.join(CONTENT_DIR, "pages", `${pg.slug}.json`), JSON.stringify({ slug: pg.slug, title, blocks }, null, 2));
    console.log(`page: ${pg.slug} (${blocks.length} blocks)`);
  }

  await fs.writeFile(
    path.join(CONTENT_DIR, "redirects.json"),
    JSON.stringify(Object.fromEntries([...postRoutes].sort()), null, 2),
  );

  EXTRA_MEDIA.forEach((m) => mediaQueue.add(m));
  await downloadMedia();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
