// Public address of the site, used for canonical links, Open Graph, the sitemap and robots.txt.
// Set NEXT_PUBLIC_SITE_URL (for example in .env.local or your hosting dashboard) to your real domain.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "")
