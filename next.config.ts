import type { NextConfig } from "next";
import postRedirects from "./content/redirects.json";

// Old WordPress category slugs -> new routes
const CATEGORY_REDIRECTS: Record<string, string> = {
  "our-shaking-practice": "/shaking-practice",
  "the-ashram": "/the-ashram",
  "shaking-near-you": "/shaking-near-you",
  "shake-days": "/shake-days",
  retreats: "/retreats",
  "ratu-bagus-and-his-work": "/ratu-bagus",
  "news-and-blog": "/news",
};

const nextConfig: NextConfig = {
  images: {
    // One modern format and a short width ladder keep Vercel's optimised-image cache small:
    // no source is wider than 1600px, so larger variants would only duplicate it.
    formats: ["image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600],
    imageSizes: [96, 256, 384],
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 31,
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }],
  },
  async redirects() {
    return [
      ...Object.entries(CATEGORY_REDIRECTS).map(([from, to]) => ({ source: `/category/${from}`, destination: to, permanent: true })),
      ...Object.entries(postRedirects as Record<string, string>)
        .filter(([from, to]) => from !== to)
        .map(([source, destination]) => ({ source, destination, permanent: true })),
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/cookie-policy-eu", destination: "/cookie-policy", permanent: true },
      { source: "/osrb-global-zoom-shake", destination: "/shaking-near-you/shaking-on-zoom", permanent: true },
      { source: "/:lang(es|fr|de|nl|it|id|ru)/:path*", destination: "/:path*", permanent: false },
    ];
  },
};

export default nextConfig;
