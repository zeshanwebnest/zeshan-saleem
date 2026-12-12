import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { caseStudies, services } from "@/lib/content";
import { developerPages } from "@/lib/developer-pages";
import { absoluteUrl } from "@/lib/site";

const PREVIOUS_UPDATE = new Date("2026-12-11");
const LINKING_UPDATE = new Date("2026-12-12");
const UPDATED_PAGES = new Set(["/", "/work", "/case-studies", "/services", "/about"]);

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ["/", "/work", "/case-studies", "/services", "/about", "/contact", "/pricing", "/blog"];
	return [
		...pages.map((path) => ({ url: absoluteUrl(path), lastModified: UPDATED_PAGES.has(path) ? LINKING_UPDATE : PREVIOUS_UPDATE })),
		...Object.values(developerPages).map(({ path }) => ({ url: absoluteUrl(path), lastModified: LINKING_UPDATE })),
		...services.map((service) => ({ url: absoluteUrl(`/services/${service.slug}`), lastModified: LINKING_UPDATE })),
		// Only case studies that are open to indexing; thin ones are noindex until confirmed
		...caseStudies.filter((item) => item.indexable).map((item) => ({ url: absoluteUrl(`/case-studies/${item.slug}`), lastModified: LINKING_UPDATE })),
		...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.dateModified })),
	];
}
