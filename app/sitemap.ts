import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog-posts";
import { caseStudies, services } from "@/lib/content";
import { costGuides } from "@/lib/cost-guides";
import { developerPages } from "@/lib/developer-pages";
import { absoluteUrl } from "@/lib/site";

const PREVIOUS_UPDATE = new Date("2026-12-11");
const LINKING_UPDATE = new Date("2026-12-12");
const PRICING_UPDATE = new Date("2026-12-13");
const CARE_PLAN_UPDATE = new Date("2026-12-15");
const CASE_STUDY_UPDATE = new Date("2026-12-17");
const CONTACT_EMAIL_UPDATE = new Date("2026-12-18");
const SERVICE_NAVIGATION_UPDATE = new Date("2026-12-18");
const UPDATED_PAGES = new Set(["/", "/work", "/case-studies", "/services", "/about"]);
const PRICING_UPDATED_PAGES = new Set(["/", "/services", "/pricing", "/contact", "/blog"]);
const UPDATED_CASE_STUDY_LISTINGS = new Set(["/work", "/case-studies"]);
const UPDATED_CASE_STUDY_SLUGS = new Set(["copper-essentials", "evoptix", "advantage", "electric-miles", "invest-loft"]);
const CONTACT_EMAIL_PAGES = new Set(["/", "/about", "/contact"]);
const SERVICE_NAVIGATION_PAGES = new Set([
	"wordpress-development",
	"woocommerce-development",
	"shopify-development",
	"woocommerce-to-shopify-migration",
	"wordpress-migration",
	"white-label-development",
]);

export default function sitemap(): MetadataRoute.Sitemap {
	const pages = ["/", "/work", "/case-studies", "/services", "/about", "/contact", "/pricing", "/blog"];
	return [
		...pages.map((path) => ({
			url: absoluteUrl(path),
			lastModified: CONTACT_EMAIL_PAGES.has(path)
				? CONTACT_EMAIL_UPDATE
				: UPDATED_CASE_STUDY_LISTINGS.has(path)
					? CASE_STUDY_UPDATE
					: path === "/services"
						? SERVICE_NAVIGATION_UPDATE
						: PRICING_UPDATED_PAGES.has(path) ? PRICING_UPDATE : UPDATED_PAGES.has(path) ? LINKING_UPDATE : PREVIOUS_UPDATE,
		})),
		...Object.values(developerPages).map(({ path }) => ({ url: absoluteUrl(path), lastModified: PRICING_UPDATE })),
		...Object.values(costGuides).map(({ path, dateModified }) => ({ url: absoluteUrl(path), lastModified: dateModified })),
		...services.map((service) => ({
			url: absoluteUrl(`/services/${service.slug}`),
			lastModified: SERVICE_NAVIGATION_PAGES.has(service.slug)
				? SERVICE_NAVIGATION_UPDATE
				: service.slug === "wordpress-care-plans" ? CARE_PLAN_UPDATE : PRICING_UPDATE,
		})),
		// Only case studies that are open to indexing; thin ones are noindex until confirmed
		...caseStudies.filter((item) => item.indexable).map((item) => ({
			url: absoluteUrl(`/case-studies/${item.slug}`),
			lastModified: UPDATED_CASE_STUDY_SLUGS.has(item.slug) ? CASE_STUDY_UPDATE : LINKING_UPDATE,
		})),
		...blogPosts.map((post) => ({ url: absoluteUrl(`/blog/${post.slug}`), lastModified: post.dateModified })),
	];
}
