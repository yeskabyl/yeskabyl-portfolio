/**
 * Absolute site URL, used for metadata, the sitemap and OG images.
 * Priority: explicit NEXT_PUBLIC_SITE_URL → Vercel production domain → localhost.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
