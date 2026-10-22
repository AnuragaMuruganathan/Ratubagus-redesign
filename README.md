# Ratu Bagus — Next.js redesign

Rebuild of ratubagus.com. It reuses the original content and media and keeps the saffron, amber and gold brand colours. Text is set in Montserrat, which matches the logo, with Oleo Script for accents.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Content

Everything under `content/` and `public/media/` comes from the live WordPress site:

```bash
node scripts/import-content.mjs
```

The script reads the rendered pages, turns them into typed blocks in `content/posts/*.json`, downloads the original media, and writes `content/redirects.json`. That file maps old WordPress URLs to the new routes for `next.config.ts`. Media files that are already downloaded are skipped.

## Structure

- `app/page.tsx`: home page
- `app/[category]`: category listings, with routes taken from `lib/site.ts` → `CATEGORY_META`
- `app/[category]/[slug]`: all 50 posts
- `app/a-message-from-ratu`, `app/contact`, and the legal pages
- `components/`: header, footer, hero slider, retreats rail (GSAP pin), block renderer, price table
