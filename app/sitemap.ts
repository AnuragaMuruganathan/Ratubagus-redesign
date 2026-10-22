import type { MetadataRoute } from "next";
import { categories, postIndex } from "@/lib/content";
import { LEGAL, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/a-message-from-ratu",
    "/contact",
    ...categories.map((c) => `/${c.route}`),
    ...postIndex.map((p) => `/${p.category}/${p.slug}`),
    ...LEGAL.map((l) => l.href),
  ];
  return paths.map((p) => ({ url: `${SITE.url}${p === "/" ? "" : p}` }));
}
