import copperEssentials from "@/public/images/work/premier-solution-hub/copper-essentials.webp";
import nycIconLimo from "@/public/images/work/premier-solution-hub/nyc-icon-limo.webp";
import nycPremierLimo from "@/public/images/work/premier-solution-hub/nyc-premier-limo.webp";
import premierSolutionHub from "@/public/images/work/premier-solution-hub/premier-solution-hub.webp";
import hsyHauteCouture from "@/public/images/blog/shopify-store-customization-guide.webp";
import maziSupplements from "@/public/images/work/shopify/mazi-supplements.webp";
import { pricing, profile, type CaseStudySlug, type LiveWebsiteProject, type Service, type ServiceSlug } from "./content";

export interface DeveloperLanding {
	path: string;
	service: Omit<Service, "examples"> & { examples: (CaseStudySlug | LiveWebsiteProject)[] };
	priceSummary: string;
	portfolioSummary: string;
	guideSlugs: readonly string[];
}

const { wordpressWebsite, shopifyStore, shopifyTheme, speedOptimization, hourly } = pricing.rates;
const { basic, growth, pro } = pricing.care.tiers;
const carePrices = `$${basic.monthly}/month for Basic, $${growth.monthly}/month for Growth, and $${pro.monthly}/month for Pro`;

const commonFaqs = [
	{ question: "Do you work during US business hours?", answer: `I work remotely from ${profile.location} and overlap with US business hours daily. I schedule calls with clients across US time zones and share written updates between calls.` },
	{ question: "How do payments work?", answer: "I provide a fixed quote for the agreed scope before project work begins. You pay by milestone via PayPal or bank transfer." },
	{ question: "Who owns the website and code?", answer: "You own your website, domain, and the code I write for your project. You can review my work on a staging site or preview before it goes live." },
	{ question: "Can you support me after launch?", answer: "Yes. I can scope launch fixes, ongoing updates, and maintenance separately. You can also choose a monthly care plan." },
];

const premierSolutionHubProjects = [
	{
		kind: "live-website",
		slug: "copper-essentials",
		name: "Copper Essentials",
		platform: "WordPress",
		market: "US market",
		domain: "copperessentials.com",
		liveUrl: "https://copperessentials.com/",
		contribution: "I built an online store where US shoppers can browse and buy copper drinkware and accessories.",
		thumb: { src: copperEssentials, alt: "Copper Essentials storefront homepage" },
	},
	{
		kind: "live-website",
		slug: "nyc-icon-limo",
		name: "NYC Icon Limo",
		platform: "WordPress",
		market: "US market",
		domain: "nyciconlimo.com",
		liveUrl: "https://nyciconlimo.com/",
		contribution: "I built a website for this New York chauffeur service, with pages for its fleet, airport transfers, and reservations.",
		thumb: { src: nycIconLimo, alt: "NYC Icon Limo homepage" },
	},
	{
		kind: "live-website",
		slug: "nyc-premier-limo",
		name: "NYC Premier Limo",
		platform: "WordPress",
		market: "US market",
		domain: "nycpremierlimo.com",
		liveUrl: "https://nycpremierlimo.com/",
		contribution: "I built a website for travelers to explore airport transfers and private car services in the New York area and request a quote.",
		thumb: { src: nycPremierLimo, alt: "NYC Premier Limo homepage" },
	},
	{
		kind: "live-website",
		slug: "premier-solution-hub",
		name: "Premier Solution Hub",
		market: "US market",
		domain: "premiersolutionhub.com",
		liveUrl: "https://premiersolutionhub.com/",
		contribution: "I built the company’s website to explain its dispatch, customer support, and marketing services for US transportation operators.",
		thumb: { src: premierSolutionHub, alt: "Premier Solution Hub homepage" },
	},
] satisfies LiveWebsiteProject[];

const shopifyProjects = [
	{
		kind: "live-website",
		slug: "hsy-haute-couture",
		name: "HSY Haute Couture",
		platform: "Shopify",
		domain: "theworldofhsy.com",
		liveUrl: "https://theworldofhsy.com/",
		contribution: "I worked on this Shopify fashion storefront, which presents bridal, menswear, and formalwear collections.",
		thumb: { src: hsyHauteCouture, alt: "HSY Haute Couture storefront homepage" },
	},
	{
		kind: "live-website",
		slug: "mazi-supplements",
		name: "MAZI Supplements",
		platform: "Shopify",
		domain: "mazisupplements.com",
		liveUrl: "https://www.mazisupplements.com/",
		contribution: "I worked on this Shopify storefront for a supplement brand, with product information and online ordering.",
		thumb: { src: maziSupplements, alt: "MAZI Supplements storefront homepage" },
	},
] satisfies LiveWebsiteProject[];

export const developerPages = {
	wordpress: {
		path: "/wordpress-developer",
		priceSummary: `Websites from $${wordpressWebsite.amount} · Care plans from $${basic.monthly}/mo · Small fixes $${hourly.amount}/hr (USD)`,
		portfolioSummary: `I’ve completed ${profile.websitesDelivered} websites, including ${profile.wordpressSites} WordPress sites. The examples below include ${premierSolutionHubProjects.length} projects I built for the US market through Premier Solution Hub, along with work for international clients.`,
		guideSlugs: ["wordpress-redesign-vs-rebuild-vs-migration", "wordpress-website-maintenance-checklist", "why-is-my-wordpress-site-slow"],
		service: {
			slug: "wordpress-development",
			inquiry: "wordpress-website",
			name: "WordPress developer",
			seoTitle: "Freelance WordPress Developer | Zeshan Saleem",
			seoDescription: `Remote WordPress developer for US businesses and teams worldwide. Get custom websites, themes, plugins, and WooCommerce stores. Websites start at $${wordpressWebsite.amount} USD.`,
			h1: "WordPress developer",
			opening: "I build WordPress sites for US businesses and agencies and work with clients worldwide. I can build a new site your team can update, redesign your existing site, or add a custom theme or plugin.",
			question: "What can I build for your WordPress site?",
			answer: [
				"If you need a business website or a redesign, I plan the pages around your content and how customers get in touch. For an existing site, I can build a theme for the layout or write a plugin for a specific feature or integration.",
			],
			included: [
				"Business websites and redesigns with editable page templates",
				"Custom themes and reusable sections for your team",
				"Custom plugins and integrations for specific workflows",
				"WooCommerce store setup and payment integrations",
			],
			examples: [...premierSolutionHubProjects, "advantage", "autofocuss-marketing"],
			processHeading: "How I run a WordPress project",
			inquiryTips: ["Your current site or a reference site", "The pages, features, or store workflows you need", "Any content, integrations, or URLs that need to carry over"],
			faqs: [
				{ question: "How much does a WordPress project cost?", answer: `Business websites start at $${wordpressWebsite.amount}. I quote redesigns, themes, and plugins after reviewing the scope. Small tasks and fixes are $${hourly.amount}/hr, and WordPress care plans are ${carePrices}.` },
				{ question: "How long does a WordPress build or redesign take?", answer: "It depends on the pages, features, and how much content is ready. I confirm the timeline with the fixed quote once I’ve reviewed your brief." },
				...commonFaqs,
			],
			cta: "Discuss my WordPress project",
		},
	},
	shopify: {
		path: "/shopify-developer",
		priceSummary: `Stores from $${shopifyStore.amount} · Theme customization from $${shopifyTheme.amount} · Care plans from $${basic.monthly}/mo · Speed optimization from $${speedOptimization.amount} (USD)`,
		portfolioSummary: `I’ve completed ${profile.shopifyStores} Shopify store projects. The EVoptix case study shows how I built the storefront and its homepage product filters.`,
		guideSlugs: ["custom-shopify-theme-vs-ready-made-theme", "shopify-homepage-product-filters", "how-a-custom-shopify-theme-is-built"],
		service: {
			slug: "shopify-development",
			inquiry: "shopify",
			name: "Shopify developer",
			seoTitle: "Freelance Shopify Developer | Zeshan Saleem",
			seoDescription: `Remote Shopify developer for US merchants and teams worldwide. Store setup from $${shopifyStore.amount} USD, with custom themes, product filters, and care plans available.`,
			h1: "Shopify developer",
			opening: "I build Shopify stores for US merchants and work with teams worldwide. I can set up a new store, build a custom theme, or improve the theme you already use.",
			question: "What can I build for your Shopify store?",
			answer: [
				"I start with what your customers need to find or compare before they buy. From there, I plan the store setup, template changes, product filters, and integrations around your catalog and team.",
			],
			included: [
				"Store setup with products, collections, and a tested checkout",
				"Custom themes and sections, or changes to an existing theme",
				"Product filters, finders, and collection browsing",
				"App integrations and speed optimization for images, scripts, or theme code",
			],
			examples: ["evoptix", ...shopifyProjects],
			processHeading: "How I run a Shopify project",
			inquiryTips: ["Your store URL or a reference store", "Your products, collections, and theme requirements", "Any apps or tools the store needs to connect to"],
			faqs: [
				{ question: "How much does Shopify development cost?", answer: `Store setup starts at $${shopifyStore.amount}, theme customization starts at $${shopifyTheme.amount}, and speed optimization starts at $${speedOptimization.amount}. Shopify care plans are ${carePrices}. I confirm a fixed quote after reviewing the project scope.` },
				{ question: "How long does a Shopify project take?", answer: "The timeline depends on the catalog, theme changes, and integrations. I confirm the schedule with the quote and share a preview before publishing." },
				...commonFaqs,
			],
			cta: "Discuss my Shopify store",
		},
	},
} satisfies Record<string, DeveloperLanding>;

export function getDeveloperPage(service: ServiceSlug) {
	return Object.values(developerPages).find((page) => page.service.slug === service);
}
