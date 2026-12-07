// Production origin used for canonical links, Open Graph URLs, JSON-LD, the sitemap and robots.txt.
// It defaults to the live domain so a missing environment variable can never leak localhost into SEO output.
// Override with NEXT_PUBLIC_SITE_URL only if the primary domain changes.
const PRODUCTION_ORIGIN = "https://www.zeshansaleem.com";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || PRODUCTION_ORIGIN).replace(/\/+$/, "");

export const siteName = "Zeshan Saleem";

/** Absolute URL on the production origin for a site path such as "/work/evoptix". */
export function absoluteUrl(path = "/") {
	// The home URL has no trailing slash, matching how Next.js writes the canonical tag
	if (path === "/" || path === "") return siteUrl;
	return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
