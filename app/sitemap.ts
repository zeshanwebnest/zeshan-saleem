import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { caseStudies, services } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

// Date the page content last changed. Update it when you edit these pages, rather than stamping every build.
const CONTENT_UPDATED = new Date("2026-12-07");

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ["/", "/work", "/case-studies", "/services", "/about", "/contact", "/pricing", "/blog"];
	return [
		...pages.map((path) => ({ url: absoluteUrl(path), lastModified: CONTENT_UPDATED })),
		...services.map((service) => ({ url: absoluteUrl(`/services/${service.slug}`), lastModified: CONTENT_UPDATED })),
		// Only case studies that are open to indexing; thin ones are noindex until confirmed
		...caseStudies.filter((item) => item.indexable).map((item) => ({ url: absoluteUrl(`/case-studies/${item.slug}`), lastModified: CONTENT_UPDATED })),
		...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: new Date(post.date) })),
	];
}
