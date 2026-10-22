import fs from "node:fs";
import path from "node:path";
import categoriesJson from "@/content/categories.json";
import indexJson from "@/content/posts-index.json";

export type Block =
  | { type: "heading"; level: number; text: string }
  | { type: "text"; html: string }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "quote"; html: string }
  | { type: "table"; head: boolean; rows: string[][] }
  | { type: "image"; src: string; alt: string; width?: number; height?: number }
  | { type: "video"; provider: "youtube" | "vimeo"; id: string }
  | { type: "audio"; src: string; title?: string }
  | { type: "button"; href: string; label: string }
  | { type: "map"; src?: string; address?: string };

export type PostSummary = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string | null;
  date: string;
  featured: boolean;
};

export type Post = PostSummary & { subtitle: string; blocks: Block[] };

export type Page = { slug: string; title: string; blocks: Block[] };

export type Category = {
  wpSlug: string;
  route: string;
  title: string;
  intro: string[];
  count: number;
};

const CONTENT = path.join(process.cwd(), "content");

export const categories = categoriesJson as Category[];
const cleanTitle = (t: string) => t.replace(/^-+>\s*/, "");
export const postIndex = (indexJson as PostSummary[]).map((p) => ({ ...p, title: cleanTitle(p.title) }));

export function getCategory(route: string) {
  return categories.find((c) => c.route === route);
}

export function getPost(slug: string): Post | null {
  const file = path.join(CONTENT, "posts", `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  const post = JSON.parse(fs.readFileSync(file, "utf8")) as Post;
  return { ...post, title: cleanTitle(post.title) };
}

export function getPage(slug: string): Page {
  return JSON.parse(fs.readFileSync(path.join(CONTENT, "pages", `${slug}.json`), "utf8")) as Page;
}

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];

/** Best-effort start date from strings like "26-29 November 2026" or "29 Dec – 1 Jan". */
export function parseEventDate(text = ""): Date | null {
  const t = text.toLowerCase();
  const year = Number(t.match(/20\d{2}/)?.[0]);
  const day = Number(t.match(/\b(\d{1,2})\b/)?.[1]);
  let monthIdx = -1;
  let at = Infinity;
  MONTHS.forEach((m, i) => {
    const pos = t.search(new RegExp(`\\b${m}`));
    if (pos >= 0 && pos < at) [monthIdx, at] = [i, pos];
  });
  if (monthIdx < 0 || !day) return null;
  return new Date(Date.UTC(year || new Date().getUTCFullYear(), monthIdx, day));
}

export function postsIn(route: string): (PostSummary & { subtitle: string })[] {
  const list = postIndex
    .filter((p) => p.category === route)
    .map((p) => ({ ...p, subtitle: getPost(p.slug)?.subtitle ?? "" }));

  if (route === "retreats") {
    return list.sort((a, b) => {
      if (a.slug === "international-shaking-agenda") return -1;
      if (b.slug === "international-shaking-agenda") return 1;
      const da = parseEventDate(a.subtitle)?.getTime() ?? Infinity;
      const db = parseEventDate(b.subtitle)?.getTime() ?? Infinity;
      return da - db;
    });
  }
  if (route === "news") return list.sort((a, b) => b.date.localeCompare(a.date));
  return list;
}

export function relatedPosts(post: PostSummary, n = 3) {
  return postIndex.filter((p) => p.category === post.category && p.slug !== post.slug).slice(0, n);
}

export const stripTags = (html: string) =>
  html
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/\s+/g, " ")
    .trim();

/** Price rows parsed from the original accommodation table. */
export function getPriceRows() {
  const post = getPost("ashram-accommodation");
  const table = post?.blocks.find((b): b is Extract<Block, { type: "table" }> => b.type === "table" && b.rows[0]?.length === 5);
  if (!table) return [];
  return table.rows.slice(1).map((r) => {
    const [name, ...detail] = r[0].split(/<br\s*\/?>/i).map(stripTags);
    return { name, detail: detail.join(" · "), prices: r.slice(1).map((v) => Number(stripTags(v)) || 0) };
  });
}

/** "26-29 November 2026" → { day: "26", month: "Nov" } */
export function dayMonth(text = "") {
  const d = parseEventDate(text);
  if (!d) return { day: "", month: "" };
  const m = MONTHS[d.getUTCMonth()];
  return { day: String(d.getUTCDate()), month: m[0].toUpperCase() + m.slice(1) };
}
