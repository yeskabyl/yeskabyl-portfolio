# Merey Yeskabyl — Portfolio

Personal portfolio site: a single-page, dark, editorial-style site introducing my education, experience at
AITUConnect, the University RAG Assistant project, my tech stack and what I'm learning next.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide React

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (also type-checks)
npm run start      # serve the production build
npm run lint
```

## Editing content

All text lives in [`src/lib/content.ts`](src/lib/content.ts). Components only render it.

- **Email / Telegram:** set `links.email` and `links.telegram` (Telegram username without `@`). While they are empty
  strings, the Contact section shows "To be added" instead of a link.
- **Project status:** `featuredProject.implemented` and `featuredProject.planned` are rendered as separate lists. Move
  an item from `planned` to `implemented` only once it ships.

## Structure

```
src/
  app/
    layout.tsx            fonts, SEO metadata, skip link, motion provider
    page.tsx              section order + JSON-LD (schema.org Person)
    globals.css           design tokens (@theme), utilities, component styles
    icon.svg              favicon
    opengraph-image.tsx   social preview image (generated at build time)
    sitemap.ts, robots.ts, not-found.tsx
  components/             one file per section, plus small shared pieces
    rag-pipeline.tsx      interactive Documents → Embeddings → Qdrant → Retrieval → Answer diagram
  lib/
    content.ts            all site copy and links
    site.ts               absolute site URL for metadata
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repository. Vercel detects Next.js automatically; keep the
   default build command (`next build`) and output settings.
3. *(Optional)* Add the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://merey.dev`) if you use a
   custom domain. Without it, metadata, the sitemap and OG images use Vercel's production domain
   (`VERCEL_PROJECT_PRODUCTION_URL`), which Vercel sets automatically.
4. Deploy. Every push to the default branch redeploys; pull requests get preview URLs.

Or from the command line: `npx vercel` (preview) and `npx vercel --prod` (production).

## Accessibility & motion

- Semantic landmarks, a skip link, visible focus rings, and labelled icon links.
- All animation respects `prefers-reduced-motion`. The RAG diagram's auto-play can be paused and is disabled for
  reduced-motion users.
- Content stays visible without JavaScript (`<noscript>` override for scroll reveals).
