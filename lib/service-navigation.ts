import { getService, type CaseStudySlug } from "./content";
import { developerPages } from "./developer-pages";

export interface ServiceLink {
	name: string;
	href: string;
}

export interface ServiceCard extends ServiceLink {
	description: string;
	project?: CaseStudySlug;
}

const wordpressDevelopment: ServiceCard = {
	name: "WordPress development",
	href: "/services/wordpress-development",
	description: "Custom WordPress websites, redesigns, themes, and plugins.",
	project: "advantage",
};
const shopifyDevelopment: ServiceCard = {
	name: "Shopify development",
	href: "/services/shopify-development",
	description: "Shopify storefronts with custom themes, product discovery, and store integrations.",
	project: "evoptix",
};
const woocommerceDevelopment: ServiceCard = {
	name: "WooCommerce development",
	href: "/services/woocommerce-development",
	description: "WooCommerce store setup, product and checkout improvements, and migrations scoped to your catalog.",
};
const wordpressDeveloper: ServiceCard = {
	name: developerPages.wordpress.service.name,
	href: developerPages.wordpress.path,
	description: "See recent WordPress projects, starting rates, and how I work with clients.",
};
const shopifyDeveloper: ServiceCard = {
	name: developerPages.shopify.service.name,
	href: developerPages.shopify.path,
	description: "See recent Shopify builds, rates, and my storefront development process.",
};
const customWebsite: ServiceCard = {
	name: "Custom website development",
	href: "/services/custom-website-development",
	description: "Business websites built around your content, your users, and the functionality you need.",
	project: "electric-miles",
};
const webApplication: ServiceCard = {
	name: "Web application development",
	href: "/services/laravel-development",
	description: "Laravel and PHP applications, dashboards, and APIs built to your requirements.",
	project: "scout-court",
};
const wordpressCare: ServiceCard = {
	name: "WordPress care plans",
	href: "/services/wordpress-care-plans",
	description: "Monthly updates, backups, security checks, and uptime monitoring for WordPress sites.",
};
const shopifyCare: ServiceCard = {
	name: "Shopify care plans",
	href: "/services/shopify-care-plans",
	description: "Ongoing Shopify storefront care, including theme and app updates where applicable.",
};
const speedOptimization: ServiceCard = {
	name: "Speed optimization",
	href: "/services/speed-optimization",
	description: "Performance audits and agreed fixes for WordPress sites and Shopify stores.",
};

export const footerServiceLinks: ServiceLink[] = [wordpressDevelopment, shopifyDevelopment, wordpressDeveloper, shopifyDeveloper, customWebsite, webApplication];

export const serviceGroups = [
	{ id: "development", name: "Development", entries: [wordpressDevelopment, shopifyDevelopment, woocommerceDevelopment, customWebsite, webApplication] },
	{ id: "developer", name: "Developer", entries: [wordpressDeveloper, shopifyDeveloper] },
	{ id: "care-speed", name: "Care & speed", entries: [wordpressCare, shopifyCare, speedOptimization] },
];

const pricingLink = { name: "Pricing", href: "/pricing" };
const wordpressParts = getService("wordpress-development")?.parts?.filter(({ id }) => id === "themes" || id === "plugins")
	.map(({ id, name }) => ({ name, href: `#${id}` })) ?? [];

export const relatedServiceLinks: Partial<Record<string, ServiceLink[]>> = {
	[wordpressDevelopment.href]: [wordpressDeveloper, woocommerceDevelopment, wordpressCare, speedOptimization, ...wordpressParts],
	[woocommerceDevelopment.href]: [wordpressDevelopment, wordpressDeveloper, { name: "WordPress website cost guide", href: "/wordpress-website-cost" }],
	[shopifyDevelopment.href]: [shopifyDeveloper, shopifyCare, speedOptimization],
	[wordpressDeveloper.href]: [wordpressDevelopment, wordpressCare, speedOptimization, pricingLink],
	[shopifyDeveloper.href]: [shopifyDevelopment, shopifyCare, speedOptimization, pricingLink],
	[wordpressCare.href]: [
		wordpressDevelopment,
		wordpressDeveloper,
		shopifyCare,
		{ name: "WordPress website maintenance checklist", href: "/blog/wordpress-website-maintenance-checklist" },
	],
	[shopifyCare.href]: [shopifyDevelopment, shopifyDeveloper, wordpressCare],
	[speedOptimization.href]: [wordpressDeveloper, shopifyDeveloper, wordpressCare, shopifyCare],
};
