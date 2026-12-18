// Single source of truth for portfolio content.
// Facts come from the updated résumé (Dec 2026), the owner's corrections (Dec 2026) and the Sxopehit experience certificate.
// Do not add outcomes, metrics, clients, stacks or features here unless they can be verified.

import type { StaticImageData } from "next/image";
import copperEssentialsHome from "@/public/images/case-studies/copper-essentials-home.png";
import copperEssentialsSales from "@/public/images/case-studies/copper-essentials-sales-stats.png";
import evoptixFilters from "@/public/images/work/evoptix/evoptix-homepage-filters.webp";
import evoptixThumb from "@/public/images/work/evoptix/evoptix-filters-thumb.webp";
import evoptixFinder from "@/public/images/work/evoptix/evoptix-charger-finder.webp";
import autofocussHome from "@/public/images/work/autofocuss/autofocuss-home.webp";
import autofocussFocus from "@/public/images/work/autofocuss/autofocuss-focus-areas.webp";
import electricMilesHome from "@/public/images/work/electric-miles/electric-miles-home.webp";
import electricMilesSuite from "@/public/images/work/electric-miles/electric-miles-product-suite.webp";
import advantageHome from "@/public/images/work/advantage/advantage-home.webp";
import advantageAreas from "@/public/images/work/advantage/advantage-practice-areas.webp";

export const profile = {
	name: "Zeshan Saleem",
	firstName: "Zeshan",
	role: "Software Engineer",
	location: "Lahore, Pakistan",
	since: 2021,
	email: "zeshanwebnest@gmail.com",
	additionalEmail: "hello@zeshansaleem.com",
	phone: "+92 309 0155045",
	linkedin: "https://www.linkedin.com/in/zeshan-saleem-khiljee/",
	resumeUrl: "/assets/resume.pdf",
	photo: "/images/people/zeshan-saleem-blue-gold.png",
	// Source: résumé.
	websitesDelivered: 69,
	wordpressSites: 42,
	shopifyStores: 19,
};

/* ------------------------------------------------------------------ */
/* Inquiry options                                                     */
/* ------------------------------------------------------------------ */

/** Values used by the inquiry form's service field. Service pages prefill it via ?service=. */
export const inquiryServices = [
	{ value: "custom-website", label: "Custom website" },
	{ value: "wordpress-website", label: "WordPress website or redesign" },
	{ value: "wordpress-theme", label: "WordPress theme" },
	{ value: "wordpress-plugin", label: "WordPress plugin" },
	{ value: "woocommerce", label: "WooCommerce store or fixes" },
	{ value: "shopify", label: "Shopify storefront" },
	{ value: "woocommerce-to-shopify-migration", label: "WooCommerce to Shopify migration" },
	{ value: "wordpress-migration", label: "WordPress site migration" },
	{ value: "white-label-development", label: "White-label development for agencies" },
	{ value: "web-app", label: "Web application (Laravel / PHP)" },
	{ value: "wordpress-care-plans", label: "WordPress care plan" },
	{ value: "shopify-care-plans", label: "Shopify care plan" },
	{ value: "speed-optimization", label: "Website speed optimization" },
	{ value: "other", label: "Something else" },
] as const;

export type InquiryService = (typeof inquiryServices)[number]["value"];

/** Older ?service= values from earlier links, mapped to the current options */
export const inquiryAliases: Record<string, InquiryService> = { wordpress: "wordpress-website", laravel: "web-app" };

export const budgetRanges = ["Not sure yet", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "Over $5,000"] as const;

export const pricing = {
	rates: {
		wordpressWebsite: {
			name: "WordPress business website",
			amount: 299,
			unit: "project",
			included: ["WordPress setup and responsive design", "Pages and features scoped in the quote", "Pre-launch testing"],
		},
		shopifyStore: {
			name: "Shopify store",
			amount: 399,
			unit: "project",
			included: ["Store and theme setup", "Product and collection structure", "Storefront and checkout testing"],
		},
		shopifyTheme: {
			name: "Shopify theme customization",
			amount: 499,
			unit: "project",
			included: ["Changes to an existing theme", "Sections and templates scoped in the quote", "Preview and device testing"],
		},
		speedOptimization: {
			name: "Speed optimization",
			amount: 119,
			unit: "project",
			included: ["Performance review for WordPress or Shopify", "Agreed fixes for images, scripts, or theme code", "Speed checks before and after the work"],
		},
		hourly: {
			name: "Hourly rate",
			amount: 5,
			unit: "hour",
			included: ["Small tasks and fixes", "Scope and time estimate agreed up front"],
		},
	},
	care: {
		tiers: {
			basic: {
				name: "Basic",
				monthly: 99,
				included: ["Backups", "Security checks", "Uptime monitoring"],
			},
			growth: {
				name: "Growth",
				monthly: 149,
				included: ["Everything in Basic", "Small content and design changes", "Speed checks", "Monthly report"],
			},
			pro: {
				name: "Pro",
				monthly: 199,
				included: ["Everything in Growth", "Priority support", "More time for changes", "Conversion and SEO checks"],
			},
		},
		platforms: [
			{ id: "wordpress", name: "WordPress", updates: "WordPress core, theme, and plugin updates" },
			{ id: "shopify", name: "Shopify", updates: "Theme and app updates where applicable" },
		],
	},
} as const;

export type CarePlatform = (typeof pricing.care.platforms)[number];

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceSlug =
	| "custom-website-development"
	| "wordpress-development"
	| "woocommerce-development"
	| "shopify-development"
	| "woocommerce-to-shopify-migration"
	| "wordpress-migration"
	| "white-label-development"
	| "laravel-development"
	| "wordpress-care-plans"
	| "shopify-care-plans"
	| "speed-optimization";

export const serviceAreas = ["United States", "Worldwide"];

/** Service cards shown on the homepage. */
export interface DirectoryEntry {
	name: string;
	description: string;
	href: string;
	project: CaseStudySlug;
}

export const serviceDirectory: DirectoryEntry[] = [
	{
		name: "Custom website development",
		description: "Business websites built around your content, your users and the functionality you need.",
		href: "/services/custom-website-development",
		project: "electric-miles",
	},
	{
		name: "Custom WordPress websites and redesigns",
		description: "Sites your team can edit, with a clear CMS structure, and migrations where they're needed.",
		href: "/services/wordpress-development#websites",
		project: "advantage",
	},
	{
		name: "WordPress theme development",
		description: "Custom templates, reusable sections and editorial controls built for your content.",
		href: "/services/wordpress-development#themes",
		project: "autofocuss-marketing",
	},
	{
		name: "WordPress plugin development",
		description: "Custom functionality and integrations added to an existing WordPress site.",
		href: "/services/wordpress-development#plugins",
		project: "invest-loft",
	},
	{
		name: "Shopify storefront development",
		description: "Custom themes, product discovery and store integrations for Shopify.",
		href: "/services/shopify-development",
		project: "evoptix",
	},
	{
		name: "Web application development",
		description: "Laravel and PHP applications, dashboards and APIs built to your requirements.",
		href: "/services/laravel-development",
		project: "scout-court",
	},
];

export interface ServicePart {
	id: string;
	name: string;
	/** Label for the in-page jump links */
	shortName: string;
	inquiry: InquiryService;
	text: string;
	included: string[];
	example: CaseStudySlug;
	exampleNote: string;
}

export interface Service {
	slug: ServiceSlug;
	inquiry: InquiryService;
	/** Short name used in links and breadcrumbs */
	name: string;
	seoTitle: string;
	seoDescription: string;
	h1: string;
	opening: string;
	/** The buying question this page answers, used as its first H2 */
	question: string;
	answer: string[];
	included: string[];
	/** Linked sections on a shared page (WordPress websites, themes and plugins) */
	parts?: ServicePart[];
	examples: CaseStudySlug[];
	/** What to send with an inquiry so the first reply can be specific */
	inquiryTips: string[];
	processHeading: string;
	process?: { label: string; text: string }[];
	carePlatform?: CarePlatform["id"];
	projectPricing?: { note: string; links: { name: string; href: string }[] };
	faqs: { question: string; answer: string; link?: { name: string; href: string } }[];
	cta: string;
	ctaHeading?: string;
}

const monthlyCareProcess = [
	{ label: "Review.", text: "I check the site or store, note pending updates, and review backups and uptime monitoring." },
	{ label: "Update.", text: "I apply the agreed platform updates in a staging site or theme preview where available, then check important pages and actions." },
	{ label: "Monitor.", text: "I review security and uptime and flag issues that need attention." },
	{ label: "Changes and reporting.", text: "With Growth and Pro, I handle the agreed small changes, run speed checks, and send a monthly report. Pro also includes conversion and SEO checks." },
];

const careFaqs = [
	{ question: "Can I cancel my care plan anytime?", answer: "Care plans are billed monthly. You can contact me to stop future renewals. I confirm the cancellation terms and billing dates before the plan starts." },
	{ question: "What counts as a small change?", answer: "Small changes include updating text, swapping an image, or adjusting spacing in an existing section. I confirm the scope when you send a request and quote larger work separately." },
	{ question: "How quickly will you respond?", answer: "I confirm expected response times and how to flag urgent issues before you start. Pro includes priority support." },
	{ question: "Do you overlap with US business hours?", answer: "Yes. I work remotely with daily overlap during US business hours for calls and updates." },
	{ question: "How do I pay for the plan?", answer: "Care plans are billed monthly in USD. I confirm the billing date and payment details before work starts. Payment options are PayPal and bank transfer." },
];

const supportServices: Service[] = [
	{
		slug: "wordpress-care-plans",
		inquiry: "wordpress-care-plans",
		name: "WordPress care plans",
		seoTitle: `WordPress Care Plans | Maintenance from $${pricing.care.tiers.basic.monthly}/mo — Zeshan Saleem`,
		seoDescription: `WordPress care plans from $${pricing.care.tiers.basic.monthly}/month in USD. Get core, theme, and plugin updates, backups, security checks, and uptime monitoring for your site.`,
		h1: "WordPress care plans",
		opening: "Keep your WordPress site updated and backed up after launch. Choose monthly maintenance for the essentials, or add content changes, speed checks, and reporting.",
		question: "Who are WordPress care plans for?",
		answer: [
			"A monthly plan suits businesses and agencies with an existing WordPress site they rely on for inquiries, content, or sales. It gives routine updates and backups a regular place in the calendar.",
			"I review your setup before you start so we can identify the theme, plugins, and key pages to check when updates go out.",
		],
		included: [],
		carePlatform: "wordpress",
		examples: ["advantage"],
		inquiryTips: ["Your WordPress site URL", "The hosting setup and any known plugin or theme issues", "The plan you’re considering and the updates you need help with"],
		processHeading: "What happens each month",
		process: monthlyCareProcess,
		faqs: careFaqs,
		cta: "Ask about WordPress care",
		ctaHeading: "Which WordPress care plan fits your site?",
	},
	{
		slug: "shopify-care-plans",
		inquiry: "shopify-care-plans",
		name: "Shopify care plans",
		seoTitle: `Shopify Care Plans | Maintenance from $${pricing.care.tiers.basic.monthly}/mo — Zeshan Saleem`,
		seoDescription: `Shopify care plans from $${pricing.care.tiers.basic.monthly}/month in USD. Get theme and app updates where applicable, backups, security checks, and uptime monitoring.`,
		h1: "Shopify care plans",
		opening: "Get ongoing care for your Shopify storefront, including theme and app updates where applicable. Choose a plan based on how often you need store changes and speed checks.",
		question: "Who are Shopify care plans for?",
		answer: [
			"A monthly plan suits Shopify merchants who want someone to keep an eye on the storefront after launch. It can cover routine maintenance alongside recurring product, collection, or content updates.",
			"I review your theme, apps, and the pages shoppers rely on. When a theme change needs testing, I use a theme preview where possible and check the product, cart, and checkout flow before publishing.",
		],
		included: [],
		carePlatform: "shopify",
		examples: ["evoptix"],
		inquiryTips: ["Your Shopify store URL", "The theme and apps you rely on", "The plan you’re considering and any recurring storefront changes"],
		processHeading: "What happens each month",
		process: monthlyCareProcess,
		faqs: careFaqs,
		cta: "Ask about Shopify care",
		ctaHeading: "Which Shopify care plan fits your store?",
	},
	{
		slug: "speed-optimization",
		inquiry: "speed-optimization",
		name: "Speed optimization",
		seoTitle: `Website Speed Optimization | From $${pricing.rates.speedOptimization.amount} — Zeshan Saleem`,
		seoDescription: `Website speed optimization for WordPress and Shopify from $${pricing.rates.speedOptimization.amount} USD. Get a performance audit, agreed fixes, and before-and-after checks.`,
		h1: "Speed optimization",
		opening: "I review slow WordPress sites and Shopify stores, identify what delays key pages, and fix the bottlenecks we agree on. The work starts with a performance audit.",
		question: "What can a speed optimization project cover?",
		answer: [
			"This suits sites with slow pages, delayed interactions, or layouts that shift as they load. I check important pages on mobile and desktop and use Core Web Vitals to guide the work alongside what you notice on the site.",
			"The work depends on the platform. On WordPress, I review caching, themes, and plugins. On Shopify, I focus on storefront assets, theme code, and scripts loaded by apps.",
		],
		included: [
			"Performance audit and Core Web Vitals checks on important pages",
			"Image sizing, compression, and loading improvements",
			"WordPress caching review and configuration where appropriate",
			"Cleanup of unused or heavy plugins, apps, and scripts after reviewing dependencies",
			"Before-and-after speed checks using the same pages and test conditions",
		],
		examples: ["invest-loft"],
		inquiryTips: ["Your site or store URL and the pages that feel slow", "Any speed test reports you already have", "Recent theme, plugin, or app changes that may be related"],
		processHeading: "How a speed optimization project runs",
		process: [
			{ label: "Audit.", text: "I test the pages you share, record a baseline, and identify the main delays." },
			{ label: "Scope.", text: "I explain which fixes I recommend and confirm the price before work starts." },
			{ label: "Optimize.", text: "I work through the agreed changes and use staging or a theme preview where available." },
			{ label: "Retest.", text: "I check that key actions still work, repeat the speed tests, and share what changed." },
		],
		faqs: [
			{ question: "How much does speed optimization cost?", answer: `Projects start at $${pricing.rates.speedOptimization.amount} USD. I check the platform, pages, and likely causes before quoting the full scope.` },
			{ question: "Can you guarantee a speed score?", answer: "Results depend on your hosting, theme, third-party scripts, and visitor conditions. I report the before-and-after checks for the pages we agree to test." },
			{ question: "Will you remove plugins or apps that my site uses?", answer: "I review what each plugin or app does before proposing changes. We agree on anything to remove or replace, and I test the features that depend on it." },
			{ question: "What if I also need regular speed checks?", answer: "Growth and Pro care plans include recurring speed checks for WordPress and Shopify." },
		],
		cta: "Discuss my speed audit",
		ctaHeading: "Which pages on your site feel slow?",
	},
];

export const services: Service[] = [
	{
		slug: "custom-website-development",
		inquiry: "custom-website",
		name: "Custom website development",
		seoTitle: "Custom Business Website Development | Zeshan Saleem",
		seoDescription:
			"Custom business website development for US and worldwide clients, with responsive builds, inquiry forms, and integrations tailored to how you operate.",
		h1: "Custom website development",
		opening:
			"I build business websites around what your site actually has to do: explain your products to the right people, take the right kind of inquiry, and connect to the tools your team already uses.",
		question: "When does a business need a custom website instead of a template?",
		answer: [
			"A template works well when your content fits its pages. It starts to get in the way when your site has to explain several products or audiences, when an inquiry needs to collect specific details, or when the site has to connect to systems you already run.",
			"A custom website is planned from your content and your visitors first, then built to fit. I choose the platform with you: WordPress when your team will edit content often, or a custom PHP build when the site needs functionality a CMS would only get in the way of.",
		],
		included: [
			"A page structure planned around your content and audiences",
			"Your design built responsively, so it works on phones first",
			"Inquiry forms and the integrations your team needs",
			"Performance, technical SEO basics and pre-launch testing",
			"Domain, hosting and migration from your current site",
		],
		examples: ["electric-miles", "autofocuss-marketing"],
		inquiryTips: ["Your current site, if you have one", "Who the site is for and what they should do on it", "Tools or systems the site must connect to"],
		processHeading: "How a custom website project runs",
		faqs: [
			{ question: "What is the difference between a custom website and a template website?", answer: "A template website fits your content into pages someone else designed. A custom website starts from your content, your visitors and the actions you want them to take, so the structure, forms and integrations match your business instead of the template." },
			{ question: "Which platform will my custom website use?", answer: "It depends on who edits the site. WordPress suits teams that update content often. A custom PHP build suits sites that need functionality a CMS would only get in the way of. I recommend one after hearing what the site has to do." },
			{ question: "Can you redesign my existing website instead of starting again?", answer: "Often yes. If your content and platform still work, a redesign or a new theme is faster than a rebuild. I look at the current site first and tell you which route makes sense." },
			{ question: "Do you work with US and international clients?", answer: "Yes. I work remotely with clients in the US and worldwide, with daily overlap during US business hours for calls and updates. Written briefs and shared previews keep work moving between calls." },
		],
		cta: "Discuss a custom website",
	},
	{
		slug: "wordpress-development",
		inquiry: "wordpress-website",
		name: "WordPress websites, themes and plugins",
		seoTitle: "Custom WordPress Development Services | Zeshan Saleem",
		seoDescription:
			"Custom WordPress development for US businesses and teams worldwide. Explore website redesigns, custom themes, plugins, WooCommerce, and migration services.",
		h1: "Custom WordPress websites, themes and plugins",
		opening:
			"I've worked with WordPress since 2021: building and redesigning sites, writing custom themes, and adding functionality with plugins. Tell me which of the three you need, or describe the problem and I'll suggest one.",
		question: "Do you need a new site, a custom theme or a plugin?",
		answer: [
			"If the whole site needs to change, from structure to design, you need a website build or redesign. If the site works but your team struggles to edit pages or the layout is limited, you need a custom theme. If the site looks right but can't do something your business needs, you need a plugin.",
		],
		included: [],
		parts: [
			{
				id: "websites",
				name: "Custom WordPress websites and redesigns",
				shortName: "Websites and redesigns",
				inquiry: "wordpress-website",
				text: "New WordPress sites and redesigns of existing ones, with a content structure your team can edit without breaking the layout. When the site has to move, I handle the migration, domain and hosting so pages, forms and email keep working.",
				included: ["Content structure and page templates", "Redesigns of existing WordPress sites", "WooCommerce and payment integrations", "Migrations, domains and hosting"],
				example: "advantage",
				exampleNote: "The whole website for a Stockholm law firm, which I also maintain.",
			},
			{
				id: "themes",
				name: "WordPress theme development",
				shortName: "Themes",
				inquiry: "wordpress-theme",
				text: "A custom theme gives you templates built for your content, reusable sections your team can combine, and editorial controls that only expose what should change. It replaces a heavy multipurpose theme with code that does what your site needs.",
				included: ["Custom page and post templates", "Reusable sections for editors", "Editorial controls and settings", "Theme performance and accessibility"],
				example: "autofocuss-marketing",
				exampleNote: "Custom themes are part of my ongoing work for Autofocuss Marketing.",
			},
			{
				id: "plugins",
				name: "WordPress plugin development",
				shortName: "Plugins",
				inquiry: "wordpress-plugin",
				text: "A plugin adds functionality to an existing site without rebuilding it: a custom workflow, a listing or booking feature, or an integration with a payment provider, CRM or other system.",
				included: ["Custom features for existing sites", "Integrations with payment providers and CRMs", "Admin screens for your team", "Testing before changes reach the live site"],
				example: "invest-loft",
				exampleNote: "Custom backend features for business listings and transactions on Invest Loft.",
			},
		],
		examples: ["advantage", "autofocuss-marketing", "invest-loft"],
		inquiryTips: ["Your current site URL", "What is not working today, or what you want to add", "Any pages or features that must stay as they are"],
		processHeading: "How a WordPress project runs",
		faqs: [
			{ question: "Do I need a new WordPress site, a custom theme or a plugin?", answer: "A new site or redesign when the structure and design must change. A custom theme when the site works but is hard to edit or limited in layout. A plugin when the site looks right but cannot do something your business needs." },
			{ question: "Can you work on my existing WordPress website?", answer: "Yes. I update themes, fix problems, add features and migrate sites to new hosting. I check the current site, plugins and hosting before agreeing what to change." },
			{ question: "Do you build WooCommerce stores?", answer: "WooCommerce and payment integrations are part of my WordPress work. If selling products is the main job of the site, I will also tell you honestly whether Shopify would be a better fit." },
			{ question: "Will my team be able to edit the site after launch?", answer: "That is a design goal of every custom theme: page templates and reusable sections that editors can combine, with controls that only expose what should change." },
			{ question: "Do you handle hosting, domains and migrations?", answer: "Yes. I move sites between hosts and domains so pages, forms and email keep working, and I can advise on hosting before you buy." },
		],
		cta: "Discuss my WordPress project",
	},
	{
		slug: "shopify-development",
		inquiry: "shopify",
		name: "Shopify storefront development",
		seoTitle: "Custom Shopify Development Services | Zeshan Saleem",
		seoDescription:
			"Custom Shopify development for US merchants and teams worldwide. Explore storefront development, custom themes, product filters, and app integrations.",
		h1: "Shopify storefront development",
		opening:
			"I build custom Shopify themes around how your customers choose products. For EVoptix, I built a storefront from scratch, without a ready-made theme, and brought product filters onto the homepage.",
		question: "Should you build a custom Shopify theme or customize the one you have?",
		answer: [
			"Customize your existing theme when shoppers browse a collection and open a product without much comparison. Build a custom theme when customers have to compare details or answer a few questions before they can choose, because a standard collection grid leaves them to work that out alone.",
		],
		included: [
			"Custom Shopify themes built without a ready-made theme",
			"Product discovery: filters, finders and collection browsing",
			"Theme customization on existing stores",
			"App, tracking and automation integrations",
		],
		examples: ["evoptix"],
		inquiryTips: ["Your store URL, or a store you like", "Roughly how many products and collections you have", "Apps or tools the store must connect to"],
		processHeading: "How a Shopify storefront project runs",
		faqs: [
			{ question: "Should I build a custom Shopify theme or customize my current one?", answer: "Customize your current theme when shoppers browse a collection and open a product without much comparison. Build a custom theme when customers must compare details or answer questions before choosing." },
			{ question: "Can product filters appear on the Shopify homepage?", answer: "Yes. On the EVoptix storefront I built homepage product filters as a custom theme section so shoppers narrow the range straight from the first screen." },
			{ question: "Can you connect Shopify to tracking and other apps?", answer: "Yes. I integrate analytics, tracking and automation tools and test them before the store goes live." },
			{ question: "Do I need to supply my own products and photos?", answer: "Yes. I build the storefront and its product discovery. Product data, photography and copy come from your team, and I tell you early which product data the filters need." },
		],
		cta: "Discuss my Shopify store",
	},
	{
		slug: "laravel-development",
		inquiry: "web-app",
		name: "Web application development",
		seoTitle: "Laravel Web Application Development | Zeshan Saleem",
		seoDescription:
			"Remote Laravel development for US businesses and teams worldwide. Get custom dashboards, client portals, and APIs built around your team’s workflows.",
		h1: "Laravel web application development",
		opening:
			"When a website isn't enough, I build Laravel and PHP applications to your requirements: dashboards, portals and APIs, carried through delivery, testing and fixes.",
		question: "When do you need a web application rather than a website?",
		answer: [
			"A website mostly presents information and collects inquiries. You need a web application when people sign in to do work: manage records, move something through approval steps, see data that belongs to them, or let another system read and write data through an API.",
		],
		included: ["Laravel and PHP web applications", "Admin dashboards and client portals", "REST APIs and integrations", "MySQL database design", "Testing and fixes after delivery"],
		examples: ["scout-court"],
		inquiryTips: ["Who will use the application and what they need to do", "The data it stores and where that data comes from today", "Systems it must connect to, and any deadline"],
		processHeading: "How a Laravel web application project runs",
		faqs: [
			{ question: "When do I need a web application instead of a website?", answer: "When people sign in to do work: manage records, approve steps, see data that belongs to them, or let another system read and write data through an API." },
			{ question: "Why Laravel?", answer: "Laravel is a mature PHP framework with built-in tools for authentication, permissions, databases, queues and APIs, so the application can be built around your exact workflow." },
			{ question: "What should I prepare before asking for a quote?", answer: "A list of users and roles, examples of the data you use today, the systems the application must connect to and the smallest version your team could start using. The guide on planning a Laravel dashboard covers this in detail." },
			{ question: "Do you test and fix the application after delivery?", answer: "Yes. Projects are carried through delivery, testing and fixes, and staged releases make each step easier to check." },
		],
		cta: "Discuss my web application",
	},
	{
		slug: "woocommerce-development",
		inquiry: "woocommerce",
		name: "WooCommerce development",
		seoTitle: "WooCommerce Development Services — Zeshan Saleem",
		seoDescription: `WooCommerce development services for US and worldwide stores. Get help with setup, checkout, or migration. WordPress business websites from $${pricing.rates.wordpressWebsite.amount}.`,
		h1: "WooCommerce development services",
		opening: `I build and improve WooCommerce stores for businesses in the US and worldwide. I work remotely from ${profile.location} with daily overlap during US business hours. I’ve been building websites since ${profile.since} and have delivered ${profile.websitesDelivered} websites, including ${profile.wordpressSites} WordPress sites and ${profile.shopifyStores} Shopify stores.`,
		question: "What I build and fix in WooCommerce",
		answer: [
			"Start with the products you sell, where you ship, and what should happen after a customer places an order. Those details determine the catalog, checkout, and settings your team needs. For an existing store, I review the current theme, extensions, and order flow before proposing changes.",
			"Catalog structure matters when shoppers choose among sizes, finishes, or packs. I plan the attributes and variations around how you manage stock and what customers need to compare. That structure also gives your team a predictable way to add products after launch.",
		],
		included: [
			"New store setup with product categories, attributes, variations, and stock settings.",
			"Checkout and payment gateway setup, including Stripe or PayPal where agreed and supported by your account.",
			"Shipping zones, delivery methods, and tax settings configured to the rules you provide. Confirm tax obligations with your own advisor.",
			"Product filters and search so shoppers can narrow a catalog by the details that matter to them.",
			"Speed and checkout fixes, with testing on the pages or order steps affected by the change.",
			"Migration into WooCommerce, quoted separately after reviewing product data, order history, and redirects.",
		],
		examples: [],
		inquiryTips: [
			"Your current site or a reference store, plus a sample of the products and variations you sell.",
			"Where you sell and ship, which payment methods you need, and whether any shipping or tax rules have already been confirmed.",
			"Any apps or systems that need order or stock data, your target launch date, and which features must be ready on day one.",
			"For a fix, share the affected page, the steps that reproduce the problem, and whether it happens on mobile or desktop.",
		],
		processHeading: "How a WooCommerce project runs",
		process: [
			{ label: "Brief.", text: "We review your catalog, order flow, integrations, and launch priorities. If you are moving a store, we agree which data and URLs need to carry over." },
			{ label: "Fixed quote and milestones.", text: "I confirm the deliverables, payment milestones, and what I need from you before work starts. New requirements can be scoped separately." },
			{ label: "Staging build.", text: "I set up the agreed features on a staging site so you can review product pages, filters, and checkout before they reach customers." },
			{ label: "Test orders.", text: "We check product variations, available delivery options, payment, totals, and order emails with representative orders. I also check the buying flow on mobile." },
			{ label: "Launch.", text: "After approval, I publish the agreed changes and repeat the important checks on the live store. For a migration, we agree on the timing of the final import." },
			{ label: "Optional care plan.", text: "After launch, you can arrange ongoing updates, backups, and monitoring. We confirm who manages the site and where to find the relevant account details." },
		],
		projectPricing: {
			note: "I quote WooCommerce store work after reviewing your brief and confirming the scope. The rates below cover related services. You pay by milestone via PayPal or bank transfer, and you own your site, domain, and the code I write for the project.",
			links: [
				{ name: `WordPress business website from $${pricing.rates.wordpressWebsite.amount}`, href: "/pricing" },
				{ name: `Small fixes $${pricing.rates.hourly.amount}/hr`, href: "/pricing#usd-pricing-heading" },
				{ name: `WordPress care plans $${pricing.care.tiers.basic.monthly}/$${pricing.care.tiers.growth.monthly}/$${pricing.care.tiers.pro.monthly}/mo`, href: "/services/wordpress-care-plans" },
				{ name: `Speed optimization from $${pricing.rates.speedOptimization.amount}`, href: "/services/speed-optimization" },
			],
		},
		faqs: [
			{ question: "How long does a WooCommerce build take?", answer: "I confirm a timeline with the quote. The catalog, custom checkout steps, product data, and speed of approvals all affect it. An existing store migration also needs time to verify transferred data and redirects." },
			{ question: "Should I choose WooCommerce or Shopify?", answer: "WooCommerce fits a WordPress site that needs an integrated store and control over its hosting and extensions. Shopify can suit a team that wants hosted commerce and managed platform updates. See my", link: { name: "WordPress and Shopify comparison", href: "/blog/wordpress-vs-shopify-which-platform-to-choose" } },
			{ question: "Can you fix an existing WooCommerce store?", answer: "Yes. I can review issues with product pages, checkout, or performance. Share the steps that reproduce the problem and any recent changes. I plan a fix and test it on staging when available." },
			{ question: "What do you need to start?", answer: "Send your URL, a sample product list, your selling regions, and the payment and shipping methods you use. For an existing store, list any essential extensions or integrations so we can plan around them." },
			{ question: "Do you work during US business hours?", answer: "Yes. My schedule overlaps with US business hours daily for calls and reviews. I share written updates between calls so your team can review decisions at a convenient time." },
		],
		cta: "Discuss my WooCommerce store",
		ctaHeading: "What does your WooCommerce store need?",
	},
	{
		slug: "woocommerce-to-shopify-migration",
		inquiry: "woocommerce-to-shopify-migration",
		name: "WooCommerce to Shopify migration",
		seoTitle: "WooCommerce to Shopify Migration Services | Zeshan Saleem",
		seoDescription: "Move from WooCommerce to Shopify with tested data imports, a 301 redirect map and a planned launch. Get a fixed quote after an audit of your live store.",
		h1: "WooCommerce to Shopify migration",
		opening: "I help merchants migrate from WooCommerce to Shopify while keeping the existing store available during preparation. We agree what data moves, how your checkout will work on Shopify, and how customers will reach the right pages after the switch.",
		question: "What moves from WooCommerce to Shopify?",
		answer: [
			"I start with a small test import covering your most common product types and your awkward edge cases. A simple SKU may move cleanly while a bundle, subscription or product with several options needs a different setup. I list those differences before quoting and agree how to handle anything the new store needs to recreate.",
			"Import products and customer records before bringing across order history so the migration can match records where supported. I verify samples across all three sets and agree how to handle missing records or data outside the import scope.",
		],
		included: [
			"Products, variants, SKUs, inventory, images and the collection structure agreed in the audit.",
			"Customer names, email addresses and eligible addresses, with a plan for signing in on Shopify and checking consent settings.",
			"Historical orders where the chosen migration app supports the fields you need, or a WooCommerce archive if you only need those orders for reference.",
			"Rebuilds for selected pages, store navigation, shipping rules, discounts or app workflows agreed in scope.",
			"A 301 redirect map for changed product, category and content URLs, plus launch checks for tracking, the sitemap and indexability.",
		],
		examples: [],
		inquiryTips: [
			"Your live WooCommerce URL and a Shopify store URL if you already have a store set up.",
			"Approximate product, customer and order counts, plus an example of a complex product or variation.",
			"Extensions and integrations you depend on, including subscriptions, reviews, stock, fulfillment and accounting.",
			"Your desired launch window, busiest sales periods, and the pages or records your team needs to keep.",
		],
		processHeading: "How the Shopify migration works",
		process: [
			{ label: "Audit the live store.", text: "I review the catalog, active extensions, content and current URLs. We identify required records, paid tools and launch dependencies before I provide a fixed quote." },
			{ label: "Prepare a private Shopify preview.", text: "I transfer a sample and check product options, stock, images and contact fields. We settle the treatment of order history and store features before the main import." },
			{ label: "Import and test.", text: "I reconcile record counts and spot-check sample products and orders. We test payments, delivery, tax settings, notifications and checkout on mobile before launch." },
			{ label: "Set up redirects.", text: "I map old URLs to their closest new equivalents, check redirect destinations, and review internal links, metadata and canonicals for priority pages." },
			{ label: "Switch after approval.", text: "We schedule a low-traffic window, sync the last changes and orders agreed in scope, connect the domain and test checkout again. I verify redirects, analytics and the sitemap on the live store." },
		],
		projectPricing: {
			note: "You get a fixed quote after a store audit. Catalog complexity, order history, content, redirects and app requirements determine the scope. I identify Shopify subscription and app fees separately. The hourly rate below applies to separately agreed small fixes.",
			links: [
				{ name: `Small fixes at $${pricing.rates.hourly.amount}/hr`, href: "/pricing#usd-pricing-heading" },
				{ name: "Shopify store cost guide", href: "/shopify-store-cost" },
			],
		},
		faqs: [
			{ question: "Can you move my customers and WooCommerce order history?", answer: "I can import customer records and scope historical orders through a compatible migration app. Shopify’s normal CSV import does not cover historical orders. I check which fields come through before the final transfer. See", link: { name: "Shopify’s WooCommerce migration guide", href: "https://help.shopify.com/en/manual/migrating-to-shopify/migrating-from-woocommerce" } },
			{ question: "Can customers keep their existing passwords?", answer: "WooCommerce passwords do not transfer. With Shopify’s current customer accounts, shoppers use an email verification code. If you use legacy accounts, plan to invite customers to set a new password." },
			{ question: "Will my store be unavailable during the move?", answer: "Your WooCommerce store can stay open while I prepare and test Shopify. We agree on a launch window and decide whether checkout or stock updates need a brief pause so the final sync captures everything." },
			{ question: "What happens to my existing rankings and product URLs?", answer: "I plan 301 redirects to corresponding pages where paths change, make sure new pages can be crawled and verify priority URLs after launch. Search visibility may move while search engines process the changes." },
			{ question: "How long does a WooCommerce to Shopify migration take?", answer: "Catalog size, variant structure, the amount of order history, integrations, content and approvals affect the timeline. I give you a schedule after the audit, including time for testing and your review." },
			{ question: "Can I see an example of your WooCommerce work?", answer: "Copper Essentials shows the work I did on its existing WooCommerce store, including catalog, checkout and performance improvements. Read the", link: { name: "Copper Essentials WooCommerce case study", href: "/case-studies/copper-essentials" } },
		],
		cta: "Discuss my Shopify migration",
		ctaHeading: "Ready to review your WooCommerce store?",
	},
	{
		slug: "wordpress-migration",
		inquiry: "wordpress-migration",
		name: "WordPress migration services",
		seoTitle: "WordPress Migration Services for Host and Domain Moves",
		seoDescription: "Move a WordPress site to a new host or domain with a staging copy, tested backups, redirects where URLs change and launch checks for search visibility.",
		h1: "WordPress migration services",
		opening: "I migrate WordPress websites between hosts and help businesses move to a new domain. I build and test a copy on the destination first, then schedule the switch around the way your site handles inquiries, bookings or orders.",
		question: "Are you changing hosts, domains or both?",
		answer: [
			"For a host-to-host move, I copy the WordPress files and database and keep the existing domain and URLs where possible. I check the new host’s PHP version, storage, caching, certificate and access before switching traffic. Keeping the same public URLs normally means there is no need for a new redirect map.",
			"For a domain change, I check where the old address appears in page content, media, menus and plugin settings. I map changed URLs to their new destinations and use a WordPress-aware update for stored URLs so theme and plugin data stay readable.",
			"I plan for a zero-downtime switch where the site and hosting allow it. The old site can keep serving pages during preparation and DNS propagation. If the site takes orders or accepts account updates, we agree how to sync recent activity and whether to pause those writes during the final transfer.",
		],
		included: [
			"A backup of files and database, with a review of what the destination needs to run the site.",
			"A staging copy to check key layouts, logins, forms, email delivery and checkout where applicable.",
			"DNS and HTTPS checks, with attention to email records if nameservers or DNS providers will change.",
			"301 redirects for changed URLs, updated internal links and canonicals, and a sitemap check after launch.",
			"A rollback plan and post-switch checks of the pages, integrations and actions your business relies on.",
		],
		examples: [],
		inquiryTips: [
			"The live site address and the current and destination hosts, if you have chosen a new one.",
			"Whether the domain or any URL structure will change, and who manages DNS and email.",
			"Any WooCommerce orders, memberships, bookings or submissions that need to be captured during the move.",
			"A preferred cutover window and a list of important pages, forms and integrations. Send access through an agreed secure method after scoping.",
		],
		processHeading: "How I migrate a WordPress website",
		process: [
			{ label: "Review the move.", text: "I inventory the site, confirm the new hosting setup and check whether URLs or email records need to change. I confirm the scope and a target window." },
			{ label: "Back up and restore to staging.", text: "I take a copy of the files and database, restore it to the destination and restrict staging access while we review the site." },
			{ label: "Check site functions.", text: "I verify SSL, logins, templates, important plugin workflows and forms. For a shop or membership site, we agree on the final data sync and test the relevant transactions." },
			{ label: "Switch traffic.", text: "After approval I apply the agreed DNS updates and redirects, then retest the public site. I keep the previous environment available through the transition where the hosting setup allows." },
			{ label: "Check the live site.", text: "I verify primary URLs, redirect destinations, tracking and indexing settings. I share the checks completed and what to monitor after cutover." },
		],
		faqs: [
			{ question: "Can I move WordPress to another host and keep the same domain?", answer: "Yes. On a host-only move I aim to keep the same domain and permalink structure. Visitors keep using the same addresses once DNS points to the new host." },
			{ question: "Can you guarantee zero downtime?", answer: "I use staging, a controlled DNS switch and an available rollback copy to minimize interruption. How the host handles the change and how the site records live orders or submissions determine whether a brief pause is needed." },
			{ question: "What happens to my email when hosting changes?", answer: "First I check who handles mail and where DNS is managed. If email stays with the same provider, the existing mail records need to carry over. Moving mailboxes is a separate scope item." },
			{ question: "Will changing domains affect SEO?", answer: "I set up 301 redirects to corresponding destinations, update internal links and canonical URLs, and check indexing and the sitemap after launch. Search visibility can fluctuate while the new URLs are crawled." },
			{ question: "How long does a WordPress site migration take?", answer: "File and database sizes, the hosting setup, DNS access and live changes all affect timing. I separate staging and testing time from the launch window when I scope the move." },
			{ question: "Can you test and maintain the site after it moves?", answer: "I verify the agreed site functions after cutover and share the launch checks. We can arrange ongoing WordPress updates, backups and monitoring as a separate care plan." },
		],
		cta: "Discuss my WordPress migration",
		ctaHeading: "What needs to move with your WordPress site?",
	},
	{
		slug: "white-label-development",
		inquiry: "white-label-development",
		name: "White-label web development",
		seoTitle: "White Label Web Development for Agencies | Zeshan Saleem",
		seoDescription: "White-label WordPress and Shopify development for agencies. Get help with overflow builds and fixes, with NDA support, US-hours overlap and milestone billing.",
		h1: "White-label web development for agencies",
		opening: "I provide white-label WordPress and Shopify development for agencies with more work than their in-house team can take on. Your agency leads the client relationship, keeps its brand on the project, and decides who approves work and communicates with the client.",
		question: "What can your agency hand off?",
		answer: [
			"Send a complete build or a defined part of a project, such as a set of WordPress templates or a Shopify collection redesign. I work from your designs and acceptance criteria and raise questions with your project lead before implementing anything that affects scope.",
			"If you need an overflow developer for an existing site, send the affected pages, the code or theme setup and the deadline. I can work in your repository or platform accounts and deliver through your preferred review process. An NDA is available when a project calls for one.",
		],
		included: [
			"White-label WordPress development for custom templates, editable sections, redesigns and scoped plugin changes.",
			"White-label Shopify development for theme sections, product and collection templates, storefront fixes and agreed integrations.",
			"Staging or theme previews, review notes and testing against your agency’s acceptance criteria.",
			"Milestone handoffs with the files, repository changes or instructions your team needs to maintain the work.",
			"Daily overlap with US business hours for planning, reviews and launch coordination.",
		],
		examples: [],
		inquiryTips: [
			"The platform, current site and designs or tickets, plus any existing theme, plugin or app constraints.",
			"Launch date, review milestones, and which work your team wants to keep in-house.",
			"Your preferred project tools, QA checklist, review contact and access requirements.",
			"Any NDA, branding or client-communication requirements and whether you need help on one project or recurring tickets.",
		],
		processHeading: "How white-label delivery works",
		process: [
			{ label: "Agree the handoff.", text: "We identify deliverables, acceptance criteria, the agency point of contact and any confidentiality requirements." },
			{ label: "Confirm scope and milestones.", text: "I confirm the quote, review dates and payment schedule. You approve scope changes before they become additional work." },
			{ label: "Build in your workflow.", text: "I use your preferred repository, tickets or preview tools where practical and share updates during the agreed overlap." },
			{ label: "Review and test.", text: "I share the preview, test the agreed workflows and address agency feedback before you present the work to your client." },
			{ label: "Deliver for handoff.", text: "I supply the agreed files or code and explain any launch, maintenance or access details your team needs. The agency controls the client handoff." },
		],
		faqs: [
			{ question: "Will you communicate directly with my client?", answer: "Your agency controls client communication. I report to your point of contact. I can join a call if your agency requests it and agrees on my role beforehand." },
			{ question: "Can you work under our brand and sign an NDA?", answer: "Yes. I can work within your agency’s project process and sign an NDA by agreement. We confirm which accounts, assets and client details can be shared before work begins." },
			{ question: "Can I send one small build or overflow task?", answer: "Yes. A clearly scoped task, a set of templates or a full platform build can all be reviewed. Send the work, review deadline and what approval looks like so I can confirm availability." },
			{ question: "How do milestone billing and scope changes work?", answer: "I agree on milestones, deliverables and payment timing with your agency before starting. Payments can be made by PayPal or bank transfer. I scope extra work separately and wait for your approval." },
			{ question: "Do you overlap with US hours?", answer: "Yes. My schedule overlaps daily with US business hours for calls and reviews. I also share written progress so your team can review changes between calls." },
			{ question: "Who gets the files and access at the end?", answer: "I deliver the agreed code, files and handoff notes to your agency or its nominated account. The agency manages the client handover and retains control of access." },
		],
		cta: "Discuss agency overflow work",
		ctaHeading: "What would you like to hand off?",
	},
	...supportServices,
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export type CaseStudySlug = "copper-essentials" | "evoptix" | "autofocuss-marketing" | "electric-miles" | "advantage" | "invest-loft" | "scout-court";

export interface CaseImage {
	src: StaticImageData;
	alt: string;
	caption?: string;
}

export interface LiveWebsiteProject {
	kind: "live-website";
	slug: string;
	name: string;
	platform?: string;
	market?: string;
	domain: string;
	contribution: string;
	liveUrl: string;
	thumb: CaseImage;
}

export interface CaseStudy {
	slug: CaseStudySlug;
	name: string;
	/** Platform label. Left empty when the stack has not been verified. */
	platform: string;
	year: string;
	service: ServiceSlug;
	/** Featured on the homepage project index */
	featured: boolean;
	/** One sentence about my contribution, used in project rows */
	contribution: string;
	seoTitle: string;
	seoDescription: string;
	h1: string;
	intro: string;
	/** The brief: what the client needed */
	need: string;
	built: string[];
	builtHeading?: string;
	deliveryHighlights?: string[];
	results?: {
		metrics: { label: string; value: string; note: string }[];
		comparison: string;
		monthlyNetSales: { period: string; amount: string }[];
		graphic: CaseImage;
	};
	faqs?: { question: string; answer: string }[];
	visible: { title: string; text: string }[];
	/** Where the visible features were observed */
	visibleSource?: string;
	/** Verified public URL. Leave undefined when the site can't be reached. */
	liveUrl?: string;
	liveLabel?: string;
	/** Domain shown on type-led covers */
	domain: string;
	hero?: CaseImage;
	thumb?: CaseImage;
	gallery: CaseImage[];
	/** Shown on the page when evidence is still missing */
	pendingNote?: string;
	/** Thin pages stay out of the index until the content is confirmed */
	indexable: boolean;
	role: string;
	/** Short role label for compact tables */
	roleShort: string;
	stack: string[];
	serviceLinkLabel?: string;
	/** Monthly traffic reported by the owner, shown in the project facts */
	traffic?: string;
	relatedLinks?: { label: string; href: string }[];
	/** Other sites in the project records, with notes */
	relatedSites?: { domain: string; url: string; note?: string }[];
}

const copperSales = {
	december: { orders: 33, totalSales: "$2,748.84", netSales: "$2,598.20", averageOrder: "$78.73", itemsSold: 51 },
	novemberSamePeriod: { orders: 6, netSales: "$662.87" },
	novemberFullMonth: "$1,211.98",
	octoberFullMonth: "$581.58",
};
const copperStack = ["WordPress", "WooCommerce", "Elementor", "PHP", "JavaScript"];

export const caseStudies: CaseStudy[] = [
	{
		slug: "copper-essentials",
		name: "Copper Essentials",
		platform: "WooCommerce",
		year: "2026",
		service: "woocommerce-development",
		featured: false,
		contribution: "I improved the design and speed of this WooCommerce store and provide ongoing WordPress maintenance.",
		seoTitle: "WooCommerce Developer Case Study | Copper Essentials",
		seoDescription: `Copper Essentials WooCommerce case study on design, speed and maintenance. The store recorded ${copperSales.december.orders} orders and ${copperSales.december.totalSales} in total sales from Dec 1–17, 2026.`,
		h1: "WooCommerce developer for Copper Essentials",
		intro: "I worked as the WooCommerce developer for Copper Essentials, an existing store that sells pure copper drinkware and jewelry to US customers. I improved the storefront design and speed, fixed checkout and shipping issues, and maintain the live store.",
		need: "Copper Essentials needed improvements to its live WooCommerce store. The work covered the storefront, category and product pages, mobile layouts, and the path from checkout to shipping. It also included site speed, search metadata, security and ongoing maintenance.",
		builtHeading: "What was delivered",
		built: [
			"Storefront design improvements, updated category and product pages, and mobile layout fixes.",
			"WooCommerce speed optimization through image compression and caching.",
			"Checkout and shipping fixes, plus a mobile layout fix for the signup popup.",
			"SEO setup for page titles and meta descriptions.",
			"Security hardening with Wordfence and ongoing WordPress and WooCommerce maintenance.",
		],
		results: {
			metrics: [
				{ label: "Orders", value: String(copperSales.december.orders), note: "December 1–17, 2026" },
				{ label: "Total sales", value: copperSales.december.totalSales, note: "December 1–17, 2026" },
				{ label: "Net sales compared with November", value: "About 4×", note: "December 1–17 vs. November 1–17, 2026" },
				{ label: "Average order value", value: copperSales.december.averageOrder, note: "December 1–17, 2026" },
			],
			comparison: `The store sold ${copperSales.december.itemsSold} items from December 1–17, 2026. In the same period in November, it recorded ${copperSales.novemberSamePeriod.orders} orders and ${copperSales.novemberSamePeriod.netSales} in net sales. December orders were up 450% over that period, and net sales by December 17 had already more than doubled the full November total.`,
			monthlyNetSales: [
				{ period: "October 2026", amount: copperSales.octoberFullMonth },
				{ period: "November 2026", amount: copperSales.novemberFullMonth },
				{ period: "December 1–17, 2026", amount: copperSales.december.netSales },
			],
			graphic: {
				src: copperEssentialsSales,
				alt: "Copper Essentials WooCommerce sales summary with December 1–17 orders, total sales, average order value and net sales for October through December 17.",
				caption: "WooCommerce Analytics, verified 17 December 2026.",
			},
		},
		visible: [
			{ title: "Copper product catalog", text: "Customers can browse pure copper water bottles, tumblers, mugs, sets and jewelry." },
			{ title: "US shipping", text: "Orders ship from a US warehouse with free shipping to US customers." },
		],
		liveUrl: "https://copperessentials.com/",
		liveLabel: "copperessentials.com",
		domain: "copperessentials.com",
		hero: {
			src: copperEssentialsHome,
			alt: "Textured and polished copper water bottles in the Copper Essentials homepage photo.",
			caption: "The copperessentials.com homepage. Captured December 2026.",
		},
		thumb: { src: copperEssentialsHome, alt: "A row of textured and polished copper water bottles" },
		gallery: [],
		indexable: true,
		role: "WordPress and WooCommerce developer",
		roleShort: "WooCommerce developer",
		stack: copperStack,
		serviceLinkLabel: "WooCommerce development services",
		faqs: [
			{ question: "What was my role on the Copper Essentials store?", answer: "I worked as the WordPress and WooCommerce developer on the existing store. I improved its design and speed and look after ongoing maintenance." },
			{ question: "What improvements were made to the WooCommerce store?", answer: "I improved the storefront, category and product pages, and mobile layouts. I compressed images, set up caching, fixed checkout and shipping issues, corrected the signup popup layout on mobile, set page titles and meta descriptions, and hardened security with Wordfence." },
			{ question: "What sales did WooCommerce Analytics record?", answer: `From December 1–17, 2026, the store recorded ${copperSales.december.orders} orders, ${copperSales.december.itemsSold} items sold, ${copperSales.december.totalSales} in total sales, ${copperSales.december.netSales} in net sales and a ${copperSales.december.averageOrder} average order value. From November 1–17, 2026, it recorded ${copperSales.novemberSamePeriod.orders} orders and ${copperSales.novemberSamePeriod.netSales} in net sales. December net sales were about four times the equivalent November period, and orders increased by 450%.` },
			{ question: "Which tools were used on Copper Essentials?", answer: `${copperStack.join(", ")}. I used Wordfence for security hardening.` },
			{ question: "Do I still maintain the WooCommerce store?", answer: "Yes. I provide ongoing WordPress and WooCommerce maintenance for the live Copper Essentials store." },
		],
		relatedLinks: [
			{ label: "WordPress development for existing sites", href: "/services/wordpress-development" },
			{ label: "Recent work as a WordPress developer", href: "/wordpress-developer" },
			{ label: "WordPress care plans for ongoing maintenance", href: "/services/wordpress-care-plans" },
			{ label: "Speed optimization for WordPress and WooCommerce", href: "/services/speed-optimization" },
			{ label: "WordPress website cost guide", href: "/wordpress-website-cost" },
		],
	},
	{
		slug: "evoptix",
		name: "EVoptix",
		platform: "Shopify",
		year: "",
		service: "shopify-development",
		featured: true,
		contribution: "I built this Shopify storefront from scratch, including the product filters on its homepage.",
		seoTitle: "EVoptix Custom Shopify Storefront | Zeshan Saleem",
		seoDescription:
			"How Zeshan Saleem built the EVoptix Shopify storefront from scratch, without a ready-made theme, with product filters on the homepage and tracking integrations.",
		h1: "EVoptix: a custom Shopify storefront with homepage filters",
		intro: "EVoptix sells home and workplace EV chargers. I built its Shopify storefront from scratch, without a ready-made theme.",
		need: "EV chargers differ by where they are installed, their power and their cable type. EVoptix needed a store where shoppers could compare those details and narrow the range from the homepage, without depending on a ready-made theme.",
		built: [
			"The storefront theme, built from scratch without a ready-made theme",
			"A homepage charger finder that asks where the charger will be installed, what power is needed and which cable type to use, then shows matching chargers",
			"Search and filters beside the product grid for brand, power, cable type, maximum price and MID meter",
			"Product cards with key specs, price with VAT and installation, and an option to compare chargers",
			"Automation and tracking integrations",
		],
		deliveryHighlights: [
			"A custom Shopify storefront theme built from scratch.",
			"A three-question charger finder that shows matching chargers by installation location, power and cable type.",
			"Search and filters for brand, power, cable type, maximum price and MID meter beside the product grid.",
			"Product cards with key specs, price with VAT and installation, and a compare option.",
			"Automation and tracking integrations.",
		],
		visible: [
			{ title: "Charger finder", text: "Above the catalog, shoppers choose where the charger will be installed, the power they need and the cable type. A button then shows chargers that match." },
			{ title: "Filters beside the products", text: "Search, brand, power, cable, maximum price and MID meter filters next to the product grid." },
			{ title: "Product cards built for comparison", text: "Key specs, price with VAT and installation, and a compare option on each card." },
		],
		visibleSource: "Seen on the live homepage on 7 December 2026.",
		liveUrl: "https://evoptix.com/",
		liveLabel: "evoptix.com",
		domain: "evoptix.com",
		hero: {
			src: evoptixFilters,
			alt: "EVoptix homepage with the charger finder and product filters above the first row of chargers",
			caption: "The EVoptix homepage: charger finder, category buttons, filters and the first product row. Captured 7 December 2026.",
		},
		thumb: { src: evoptixThumb, alt: "EVoptix homepage product filters beside the charger catalog" },
		gallery: [{ src: evoptixFinder, alt: "EVoptix charger finder asking where the charger goes, its power and cable type", caption: "The charger finder sits directly above the catalog." }],
		indexable: true,
		role: "Shopify developer: custom theme, homepage filters and integrations",
		roleShort: "Shopify developer",
		stack: ["Shopify", "Liquid", "JavaScript", "HTML and CSS"],
		relatedLinks: [{ label: "Shopify store cost guide", href: "/shopify-store-cost" }],
	},
	{
		slug: "autofocuss-marketing",
		name: "Autofocuss Marketing",
		platform: "WordPress",
		year: "2023 – present",
		service: "wordpress-development",
		featured: true,
		contribution: "An ongoing agency relationship: I've developed and maintained multiple websites for Autofocuss since June 2023.",
		seoTitle: "Autofocuss Marketing: Agency Web Development | Zeshan Saleem",
		seoDescription:
			"Since 2023 Zeshan Saleem has built and maintained websites for Autofocuss Marketing: WordPress builds, custom themes, plugins, migrations and integrations.",
		h1: "Autofocuss Marketing: multiple websites through an ongoing agency relationship",
		intro:
			"Autofocuss Marketing is a growth agency. Since June 2023 I've worked with them remotely as a full-stack WordPress and web developer, across multiple websites rather than a single project.",
		need: "The agency needed a developer who could build new sites and keep existing ones running over time: new builds, changes, hosting moves and integrations, without starting a new engagement for each one.",
		built: [
			"Responsive websites built with WordPress, PHP and Webflow",
			"Custom WordPress themes and plugins",
			"Hosting setups, website migrations and domain fixes",
			"Automation workflows and payment integrations",
		],
		visible: [
			{ title: "Sector focus areas", text: "The homepage presents three sectors (SaaS, healthcare and hospitality), each with its own focus area, audience and channels." },
		],
		visibleSource: "Seen on the live autofocuss.com homepage on 7 December 2026.",
		liveUrl: "https://autofocuss.com/",
		liveLabel: "autofocuss.com",
		domain: "autofocuss.com",
		hero: {
			src: autofocussHome,
			alt: "Autofocuss Marketing homepage headline with links to start a growth audit or book a call",
			caption: "The autofocuss.com homepage. Captured 7 December 2026.",
		},
		thumb: { src: autofocussHome, alt: "Autofocuss Marketing homepage" },
		gallery: [{ src: autofocussFocus, alt: "Autofocuss homepage section with three sector cards: SaaS, healthcare and hospitality", caption: "The sector focus areas on the homepage." }],
		indexable: true,
		role: "Full-stack WordPress and web developer (remote), June 2023 – present",
		roleShort: "Full-stack WordPress developer",
		stack: ["WordPress", "PHP", "Webflow"],
		relatedSites: [
			{ domain: "autofocuss.com", url: "https://autofocuss.com/", note: "autofocuss.in and autofocuss.co.uk now redirect here" },
			{ domain: "ugc.autofocuss.in", url: "https://ugc.autofocuss.in/" },
		],
	},
	{
		slug: "electric-miles",
		name: "Electric Miles",
		platform: "",
		year: "",
		service: "custom-website-development",
		featured: true,
		contribution: "I built the Electric Miles website, which introduces its EV charging products to operators, installers and drivers.",
		seoTitle: "Electric Miles EV Charging Website | Zeshan Saleem",
		seoDescription:
			"Zeshan Saleem built the Electric Miles website, which presents an EV charging product suite to operators, installers, asset owners and drivers.",
		h1: "Electric Miles: a website for an EV charging product suite",
		intro: "I built the Electric Miles website to introduce its EV charging products to charge point operators, installers, asset owners and drivers. The site explains how the products fit together and gives visitors a path to the right product or a demo.",
		need: "Electric Miles has several connected products and several audiences: charge point operators, installers, asset owners and drivers. The website had to explain how the products fit together and lead each visitor to the right product or a demo.",
		built: ["The Electric Miles website"],
		visible: [
			{ title: "One product suite, four products", text: "Installer Miles, the Electric Miles driver app, emPACT and SmartFlex each have a short summary, key points and a link so visitors can explore the product that fits their needs." },
			{ title: "A demo request in the header", text: "Visitors can select “Book a demo” in the header next to the product navigation." },
		],
		visibleSource: "Seen on the live electricmiles.com homepage on 7 December 2026.",
		liveUrl: "https://electricmiles.com/",
		liveLabel: "electricmiles.com",
		domain: "electricmiles.com",
		hero: {
			src: electricMilesHome,
			alt: "Electric Miles homepage headline, 'The operating layer for every charger, every mile', beside screens of the emPACT console and driver app",
			caption: "The electricmiles.com homepage. Captured 7 December 2026.",
		},
		thumb: { src: electricMilesHome, alt: "Electric Miles homepage" },
		gallery: [{ src: electricMilesSuite, alt: "Electric Miles product suite section with cards for Installer Miles, Electric Miles, emPACT and SmartFlex", caption: "The product suite section on the homepage." }],
		indexable: true,
		role: "Website developer",
		roleShort: "Website developer",
		stack: [],
	},
	{
		slug: "advantage",
		name: "Advantage Advokatbyrå",
		platform: "WordPress",
		year: "",
		service: "wordpress-development",
		featured: true,
		contribution: "I built the whole website for this Stockholm law firm and maintain it. It gets more than 7,000 visits a month.",
		seoTitle: "Advantage Advokatbyrå WordPress Website | Zeshan Saleem",
		seoDescription:
			"Zeshan Saleem built and maintains the WordPress website of Advantage Advokatbyrå, a Stockholm law firm, with practice-area pages and 7,000+ monthly visits.",
		h1: "Advantage Advokatbyrå: a law firm website I built and maintain",
		intro:
			"Advantage Advokatbyrå is a law firm in Stockholm advising companies and private clients. I built its WordPress website so visitors can browse practice areas in Swedish or English and request a consultation.",
		need: "A Stockholm law firm needed a website that explains many areas of law to both companies and private clients, and makes it easy for a visitor to ask for legal advice.",
		built: ["The whole website, built on WordPress in Swedish and English", "Practice-area pages, team profiles, process and FAQ sections", "The consultation form on the homepage", "Ongoing maintenance of the live site"],
		deliveryHighlights: [
			"The full WordPress site in Swedish and English, with a language menu in the header.",
			"12 practice-area pages covering business and employment law, property, contracts and dispute resolution.",
			"A homepage consultation form, team profiles, a four-step process and an FAQ section.",
			"Ongoing maintenance of the live site.",
			"The site receives more than 7,000 visits a month.",
		],
		visible: [
			{ title: "Consultation form on the homepage", text: "Visitors can describe their legal matter and request advice straight from the first screen." },
			{ title: "Practice-area pages", text: "Twelve areas of law on the homepage, from business and employment law to property, contracts and dispute resolution, each with its own page." },
			{ title: "Swedish and English", text: "The site is available in Swedish and English, with a language menu in the header." },
			{ title: "Team and process", text: "Profiles of the firm's lawyers, its four-step process for legal matters and an FAQ section." },
		],
		visibleSource: "Seen on the live advantage.se homepage on 8 December 2026.",
		liveUrl: "https://advantage.se/",
		liveLabel: "advantage.se",
		domain: "advantage.se",
		hero: {
			src: advantageHome,
			alt: "Advantage Advokatbyrå homepage: firm introduction beside a form to request legal advice",
			caption: "The advantage.se homepage. Captured 8 December 2026.",
		},
		thumb: { src: advantageHome, alt: "Advantage Advokatbyrå homepage" },
		gallery: [{ src: advantageAreas, alt: "Advantage homepage section with a grid of legal services, each with a short description and a link", caption: "Practice areas on the homepage, each linking to its own page." }],
		indexable: true,
		role: "WordPress developer: full build and ongoing maintenance",
		roleShort: "WordPress developer",
		stack: ["WordPress", "PHP"],
		traffic: "More than 7,000 visits a month",
		relatedLinks: [
			{ label: "WordPress care plans for ongoing maintenance", href: "/services/wordpress-care-plans" },
			{ label: "WordPress website cost guide", href: "/wordpress-website-cost" },
		],
	},
	{
		slug: "invest-loft",
		name: "Invest Loft",
		platform: "WordPress",
		year: "2023 – 2026",
		service: "wordpress-development",
		featured: false,
		contribution: "Custom backend features for business listings and transactions on a platform for buying and selling websites.",
		seoTitle: "Invest Loft WordPress Platform Development | Zeshan Saleem",
		seoDescription:
			"Zeshan Saleem's work on Invest Loft, a marketplace for profitable websites: custom listing and transaction features, performance work, hosting and migrations.",
		h1: "Invest Loft: listing and transaction features for a website marketplace",
		intro: "Invest Loft is a marketplace for buying and selling websites. I worked remotely as a part-time WordPress and web developer from July 2023 to November 2026. My work covered backend features for business listings and transactions, performance and user experience, and domains, hosting and migrations.",
		need: "A marketplace for online businesses has to present each business clearly, support buying and selling, and stay fast and reliable as listings grow.",
		built: ["Custom backend features for business listings and transactions", "Performance and UX optimization", "Domains, hosting and migrations"],
		visible: [
			{ title: "Business listings", text: "Each listing presents an online business for sale and gives buyers a place to review it." },
			{ title: "Buy, sell and valuation paths", text: "Buyers and sellers had separate paths through the site, and visitors could request a free website valuation through a dedicated form." },
		],
		visibleSource: "Buy, sell and valuation paths seen in an archived copy of the homepage from October 2025.",
		domain: "investloft.club",
		gallery: [],
		indexable: true,
		role: "WordPress and web developer (part-time, remote), July 2023 – November 2026",
		roleShort: "WordPress & web developer",
		stack: ["WordPress", "PHP", "MySQL", "JavaScript"],
		relatedLinks: [{ label: "WordPress care plans for an existing site", href: "/services/wordpress-care-plans" }],
	},
	{
		slug: "scout-court",
		name: "Scout Court",
		platform: "Laravel",
		year: "2025",
		service: "laravel-development",
		featured: false,
		contribution: "A Laravel web application for a basketball community, with member accounts and sign-in.",
		seoTitle: "Scout Court Laravel Web Application | Zeshan Saleem",
		seoDescription: "Scout Court, a Laravel web application for a basketball community, built by Zeshan Saleem in 2025. Case study with scope and the technologies used.",
		h1: "Scout Court: a Laravel web application",
		intro: "Scout Court is a Laravel web application for a basketball community, which I worked on in 2025.",
		need: "",
		built: ["Laravel web application development"],
		visible: [{ title: "Member accounts", text: "Members sign in, or create an account, to access the basketball community." }],
		visibleSource: "Seen on the public sign-in page in February 2026.",
		domain: "scoutcourt.com",
		gallery: [],
		pendingNote: "A fuller write-up, with approved or redacted screens, will be added once the project scope can be shared.",
		indexable: false,
		role: "Laravel developer (project, 2025)",
		roleShort: "Laravel developer",
		stack: ["Laravel", "PHP", "MySQL"],
	},
];

export const getCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug);
export const featuredProjects = caseStudies.filter((item) => item.featured);

/* ------------------------------------------------------------------ */
/* Experience, education and credentials (résumé, Dec 2026)            */
/* ------------------------------------------------------------------ */

export interface Experience {
	id: string;
	company: string;
	role: string;
	period: string;
	/** How the role is worked: main role, part-time, hybrid, remote, on-site */
	badges: string[];
	location: string;
	points: string[];
	tools: string[];
	/** "YYYY-MM"; end omitted while the role is current. Omit start when dates are not confirmed (kept out of the timeline). */
	start?: string;
	end?: string;
	related: { label: string; href: string }[];
}

/** Development roles from the résumé (Dec 2026), most recent first. The full chronology is in the CV. */
export const experience: Experience[] = [
	{
		id: "advantage",
		company: "Advantage Advokatbyrå",
		role: "WordPress Developer: website build & maintenance",
		period: "Website build & ongoing maintenance",
		badges: ["Client project", "Ongoing"],
		location: "Stockholm, Sweden",
		points: [
			"Built the whole website for this Stockholm law firm on WordPress, in Swedish and English.",
			"Practice-area pages for twelve areas of law, from business and employment law to property, contracts and dispute resolution.",
			"A consultation form on the homepage, team profiles, the firm's four-step process and an FAQ section.",
			"Ongoing maintenance of the live site, which receives more than 7,000 visits a month.",
		],
		tools: ["WordPress", "PHP", "Multilingual (sv / en)"],
		related: [
			{ label: "Advantage case study", href: "/case-studies/advantage" },
			{ label: "Custom WordPress websites and redesigns", href: "/services/wordpress-development#websites" },
		],
	},
	{
		id: "premier-solution-hub",
		company: "Premier Solution Hub",
		role: "Web Developer (project-based)",
		period: "Project-based · Ongoing",
		badges: ["Project-based", "Ongoing"],
		location: "premiersolutionhub.com",
		points: [
			"Project-based web development work with Premier Solution Hub, taken on project by project.",
			"Premier Solution Hub provides 24/7 dispatch and customer support for US transportation operators (limo, taxi and charter bus), alongside website, digital marketing and SEO services.",
		],
		tools: [],
		related: [
			{ label: "Custom website development", href: "/services/custom-website-development" },
			{ label: "Visit premiersolutionhub.com", href: "https://premiersolutionhub.com/" },
		],
	},
	{
		id: "sxopehit",
		company: "Sxopehit",
		role: "Web Software Engineer",
		period: "Feb 2025 – Present",
		badges: ["Main role"],
		location: "Lahore, Pakistan",
		points: [
			"Software engineering, IT management, technical solutions and problem solving for the company's web platforms and client work.",
			"WordPress, Shopify and PHP/Laravel development, website maintenance and performance optimization.",
		],
		tools: ["WordPress", "Shopify", "PHP", "Laravel"],
		start: "2025-02",
		related: [{ label: "WordPress websites, themes and plugins", href: "/services/wordpress-development" }, { label: "Shopify storefront development", href: "/services/shopify-development" }],
	},
	{
		id: "stellar",
		company: "Stellar Technologies",
		role: "Web Developer (Laravel / PHP)",
		period: "Mar 2025 – Present",
		badges: ["Part-time", "Hybrid"],
		location: "Pakistan",
		points: ["Project-based development for custom software: web applications, APIs and dashboards built to client requirements, through delivery, testing and fixes."],
		tools: ["Laravel", "PHP", "REST APIs", "MySQL"],
		start: "2025-03",
		related: [{ label: "Web application development", href: "/services/laravel-development" }, { label: "Scout Court case study", href: "/case-studies/scout-court" }],
	},
	{
		id: "autofocuss",
		company: "Autofocuss Marketing",
		role: "Full-Stack WordPress & Web Developer",
		period: "Jun 2023 – Present",
		badges: ["Remote"],
		location: "India (remote)",
		points: [
			"Develop and maintain multiple websites for the agency with WordPress, PHP and Webflow.",
			"Custom themes and plugins; hosting setups, website migrations and domain issues.",
			"Automation workflows and payment integrations.",
		],
		tools: ["WordPress", "PHP", "Webflow"],
		start: "2023-06",
		related: [{ label: "Autofocuss Marketing case study", href: "/case-studies/autofocuss-marketing" }, { label: "WordPress theme development", href: "/services/wordpress-development#themes" }],
	},
	{
		id: "pak-champ",
		company: "Pak Champ Soft",
		role: "WordPress, PHP, Shopify / Laravel Developer",
		period: "May 2025 – Nov 2026",
		badges: ["On-site"],
		location: "Pakistan",
		points: [
			"Dynamic WordPress and PHP websites.",
			"Shopify stores: setup, theme customization and app integration.",
			"Laravel web applications, with performance and UX optimization.",
		],
		tools: ["WordPress", "PHP", "Shopify", "Laravel"],
		start: "2025-05",
		end: "2026-11",
		related: [{ label: "Shopify storefront development", href: "/services/shopify-development" }, { label: "Web application development", href: "/services/laravel-development" }],
	},
	{
		id: "dynamasstech",
		company: "Dynamasstech",
		role: "CMS Developer & Associate Team Lead",
		period: "Aug 2025 – Dec 2025",
		badges: [],
		location: "Lahore, Pakistan",
		points: ["Senior CMS developer and associate team lead, responsible for website development and management across client projects."],
		tools: ["WordPress", "CMS"],
		start: "2025-08",
		end: "2025-12",
		related: [{ label: "Custom WordPress websites and redesigns", href: "/services/wordpress-development#websites" }],
	},
	{
		id: "invest-loft",
		company: "Invest Loft",
		role: "WordPress & Web Developer",
		period: "Jul 2023 – Nov 2026",
		badges: ["Part-time", "Remote"],
		location: "Pakistan (remote)",
		points: [
			"Custom backend features for business listings and transactions on a platform for buying and selling profitable websites.",
			"Performance and UX optimization; domains, hosting and migrations.",
		],
		tools: ["WordPress", "PHP", "MySQL"],
		start: "2023-07",
		end: "2026-11",
		related: [{ label: "Invest Loft case study", href: "/case-studies/invest-loft" }, { label: "WordPress plugin development", href: "/services/wordpress-development#plugins" }],
	},
	{
		id: "c-zone",
		company: "C-Zone",
		role: "WordPress Developer",
		period: "Sep 2021 – Sep 2022",
		badges: [],
		location: "Rahim Yar Khan, Pakistan",
		points: ["WordPress development and customization, website testing and website management."],
		tools: ["WordPress"],
		start: "2021-09",
		end: "2022-09",
		related: [{ label: "Custom WordPress websites and redesigns", href: "/services/wordpress-development#websites" }],
	},
];

/** Companies and clients from the résumé and owner-confirmed projects. Names only: no logos are used without permission. */
export const companies = [
	"Advantage Advokatbyrå",
	"Sxopehit",
	"Stellar Technologies",
	"Autofocuss Marketing",
	"EVoptix",
	"Electric Miles",
	"Premier Solution Hub",
	"Pak Champ Soft",
	"Dynamasstech",
	"Invest Loft",
	"C-Zone",
];

export const education = {
	degree: "BS Software Engineering",
	school: "The Islamia University of Bahawalpur (IUB)",
	period: "2020 – 2024",
	detail: "CGPA 3.39 / 4.00",
	project: "Final year project: Code Converter, a tool that converts code from one programming language to another.",
};

/** Exact names and issuers as documented. Previews stay off until the owner approves what can be public. */
export const credentials = [
	{ name: "BS Software Engineering", issuer: "The Islamia University of Bahawalpur", date: "2020 – 2024" },
	{ name: "Web Developer Certificate", issuer: "Invest Loft", date: "Issued July 2023" },
	{ name: "Software Engineering Experience Certificate", issuer: "Sxopehit", date: "Certifies 1 Feb 2025 – 31 Jan 2026 as Software Engineer" },
];

export const skillGroups = [
	{ name: "CMS & e-commerce", items: ["WordPress", "Custom themes & plugins", "WooCommerce", "Shopify", "Elementor", "Webflow", "Payment gateways"] },
	{ name: "Languages & frameworks", items: ["PHP", "Laravel", "JavaScript", "jQuery", "HTML5", "CSS3", "Bootstrap", "REST APIs", "MySQL", "Git"] },
	{ name: "Operations", items: ["Performance optimization", "Technical SEO", "Website migration", "Domains & hosting", "QA & testing"] },
	{ name: "CRM & automation", items: ["GoHighLevel", "LeadBuddy", "Workflow automation", "Tracking integrations"] },
];

export const languages = ["Urdu: full professional proficiency", "English: working proficiency"];

/* ------------------------------------------------------------------ */
/* Archive of delivered sites (from the portfolio sheet)                */
/* ------------------------------------------------------------------ */

export type ArchiveCategory = "WordPress" | "Shopify" | "Local websites" | "Custom & Laravel";

export interface ArchiveSite {
	domain: string;
	url: string;
	category: ArchiveCategory;
	/** Screenshot in public/images/archive, when one exists */
	image?: string;
}

const archiveImages = new Set([
	"1105social.com", "advantage.se", "advokatdoldafel.se", "anchilex.com",
	"autofocuss.co.uk", "autofocuss.com", "autofocuss.in", "betriebseinrichtung.de", "clearearservices.co.uk",
	"copperessentials.com", "corva.co.uk", "danielrazcoaching.com", "doctorlavine.com", "doctorvivekgaur.com",
	"earcare.dynamasstech.com", "easyboba.in", "ecopure-reinigungen.ch", "electricmiles.com", "elegantnestinterior.com",
	"fuzzlpet.com", "industrialpalm.com", "islamicschoolers.com", "itechsole.com", "mazisupplements.com",
	"nazirestate.com", "pakreport.pk", "pureclinic.ittechsole.com", "quranio.com",
	"raisleep.com.au", "rooted-state.com", "sabakutours.com", "sapphire-hair.ca", "shreejiibottle.in", "step-up.earth",
	"studiors.in", "tambi.in", "theworldofhsy.com", "titanlandscapeimprovement.com",
	"toyotavigo.com", "ugc.autofocuss.in", "windsorhandy.com",
]);

// Staging copies, unnamed development stores and hiring assessments are kept out of the public archive.
// They are still counted in the résumé figure; see the handoff notes.
const rawArchive: [string, ArchiveCategory, string?][] = [
	["workstaff360.com", "WordPress"],
	["1105social.com", "Shopify"],
	["nazirestate.com", "Local websites"],
	["sxrlabs.com", "WordPress"],
	["pakdigitalnews.com", "Local websites"],
	["sapphire-hair.ca", "Shopify"],
	["pakreport.pk", "Local websites"],
	["autofocuss.com", "WordPress"],
	["rooted-state.com", "Shopify"],
	["pakistanstories.pk", "Local websites"],
	["raisleep.com.au", "Shopify"],
	["islamicschoolers.com", "Local websites"],
	["ugc.autofocuss.in", "WordPress"],
	["toyotavigo.com", "Local websites"],
	["electricmiles.com", "WordPress"],
	["elegantlibaas.com", "Shopify"],
	["snrentp.com", "Local websites", "https://www.snrentp.com"],
	["shreejiibottle.in", "WordPress"],
	["theorganicshilajit.com", "Shopify"],
	["studiors.in", "WordPress"],
	["evermoregifts.com", "Shopify"],
	["shesecure.co.in", "WordPress"],
	["mazisupplements.com", "Shopify", "https://www.mazisupplements.com"],
	["windsorhandy.com", "WordPress"],
	["ecopure-reinigungen.ch", "Shopify"],
	["corva.co.uk", "WordPress"],
	["theworldofhsy.com", "Shopify"],
	["sabakutours.com", "WordPress"],
	["quranio.com", "WordPress"],
	["fuzzlpet.com", "Shopify", "https://www.fuzzlpet.com"],
	["easyboba.in", "WordPress"],
	["fomogoi.com.au", "Shopify", "https://www.fomogoi.com.au"],
	["omanbusinessfinder.com", "WordPress"],
	["danielrazcoaching.com", "Shopify"],
	["clearearservices.co.uk", "WordPress"],
	["anchilex.com", "Shopify"],
	["earcare.dynamasstech.com", "WordPress"],
	["betriebseinrichtung.de", "WordPress", "https://www.betriebseinrichtung.de"],
	["monberoriginal.nl", "Shopify"],
	["titanlandscapeimprovement.com", "WordPress"],
	["step-up.earth", "WordPress"],
	["microdatatechnologies.com", "WordPress"],
	["guttersups.com", "WordPress"],
	["doctorvivekgaur.com", "WordPress", "https://www.doctorvivekgaur.com"],
	["doctorlavine.com", "WordPress"],
	["usmanbuttcardiologist.com", "WordPress"],
	["coremart.co.uk", "WordPress"],
	["swedpakchamber.se", "WordPress"],
	["industrialpalm.com", "WordPress"],
	["itechsole.com", "WordPress"],
	["advokatdoldafel.se", "WordPress"],
	["tambi.in", "WordPress"],
	["elegantnestinterior.com", "WordPress"],
	["pureclinic.ittechsole.com", "WordPress"],
	["copperessentials.com", "WordPress"],
];

export const archive: ArchiveSite[] = rawArchive.map(([domain, category, url]) => ({
	domain,
	category,
	url: url ?? `https://${domain}`,
	image: archiveImages.has(domain) ? `/images/archive/${domain.replace(/\./g, "-")}.jpg` : undefined,
}));

// Scout Court, the only custom Laravel entry, is featured as a case study instead.
export const archiveCategories: ArchiveCategory[] = ["WordPress", "Shopify", "Local websites"];
