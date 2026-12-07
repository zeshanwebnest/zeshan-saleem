// Single source of truth for portfolio content.
// Facts come from the updated résumé (Dec 2026) and the Sxopehit experience certificate.
// Do not add outcomes, metrics, clients or features here unless they can be verified.

import type { StaticImageData } from "next/image";
import evoptixFilters from "@/public/images/work/evoptix/evoptix-homepage-filters.webp";
import evoptixThumb from "@/public/images/work/evoptix/evoptix-filters-thumb.webp";
import evoptixFinder from "@/public/images/work/evoptix/evoptix-charger-finder.webp";

export const profile = {
	name: "Zeshan Saleem",
	firstName: "Zeshan",
	role: "Software Engineer",
	location: "Lahore, Pakistan",
	since: 2021,
	email: "zeshanwebnest@gmail.com",
	phone: "+92 309 0155045",
	linkedin: "https://www.linkedin.com/in/zeshan-saleem-khiljee/",
	resumeUrl: "/assets/resume.pdf",
	photo: "/images/people/zeshan-saleem.jpg",
	// Source: résumé. Reconfirm before each résumé update (see handoff notes).
	websitesDelivered: 69,
	wordpressSites: 42,
	shopifyStores: 19,
};

/* ------------------------------------------------------------------ */
/* Services                                                            */
/* ------------------------------------------------------------------ */

export type ServiceSlug = "wordpress-development" | "shopify-development" | "laravel-development";

/** Values used by the inquiry form's service field. Service pages prefill it via ?service=. */
export const inquiryServices = [
	{ value: "wordpress", label: "WordPress website or redesign" },
	{ value: "shopify", label: "Custom Shopify store" },
	{ value: "laravel", label: "Laravel application or API" },
	{ value: "other", label: "Something else" },
] as const;

export type InquiryService = (typeof inquiryServices)[number]["value"];

export const budgetRanges = ["Not sure yet", "Under $500", "$500 – $1,500", "$1,500 – $5,000", "Over $5,000"] as const;

export interface Service {
	slug: ServiceSlug;
	inquiry: InquiryService;
	/** Short name used in navigation and rows */
	name: string;
	/** Row summary on the home and services pages */
	summary: string;
	seoTitle: string;
	seoDescription: string;
	h1: string;
	opening: string;
	problems: { title: string; text: string }[];
	deliverables: string[];
	exampleSlug: CaseStudySlug;
	exampleNote: string;
	/** What to send with an inquiry so the first reply can be specific */
	inquiryTips: string[];
	cta: string;
}

export const services: Service[] = [
	{
		slug: "wordpress-development",
		inquiry: "wordpress",
		name: "WordPress development & redesign",
		summary: "Custom themes and plugins, redesigns of existing sites, WooCommerce, and migrations between hosts.",
		seoTitle: "WordPress Development & Redesign in Lahore | Zeshan Saleem",
		seoDescription:
			"WordPress redesigns, custom themes and plugins, WooCommerce and migrations by Zeshan Saleem, a Lahore software engineer building client sites since 2021.",
		h1: "WordPress development and redesign",
		opening:
			"Is your WordPress site hard to update, slow, or missing a feature your business needs? I redesign, extend and migrate WordPress sites with custom themes and plugins, so you keep control of your content.",
		problems: [
			{
				title: "The site looks dated or is slow",
				text: "A redesign on a custom theme, with performance and UX work on the pages people use most.",
			},
			{
				title: "You need a feature a plugin can't provide",
				text: "Custom plugin and backend work, such as listing and transaction features like those I built for Invest Loft.",
			},
			{
				title: "You are moving host or domain",
				text: "Website migrations with domain and hosting setup, checking that pages, forms and email still work afterwards.",
			},
			{
				title: "You want to sell from WordPress",
				text: "WooCommerce setup and payment gateway integration on your existing site.",
			},
		],
		deliverables: [
			"Custom WordPress themes and plugins",
			"Redesigns of existing WordPress sites",
			"WooCommerce stores and payment gateways",
			"Migrations, domains and hosting",
			"Performance optimisation and technical SEO basics",
			"Elementor and Webflow builds where they suit the project",
		],
		exampleSlug: "invest-loft",
		exampleNote: "Custom backend features for business listings and transactions, plus performance, UX, hosting and migration work.",
		inquiryTips: ["Your current site URL", "What is not working today, or what you want to add", "Any pages or features that must stay as they are"],
		cta: "Discuss my WordPress site",
	},
	{
		slug: "shopify-development",
		inquiry: "shopify",
		name: "Custom Shopify development",
		summary: "Storefronts built around your catalogue, product filters, theme customisation and app or tracking integrations.",
		seoTitle: "Custom Shopify Theme Development | Zeshan Saleem",
		seoDescription:
			"Explore Zeshan Saleem's custom Shopify development work, including the EVoptix storefront with homepage product filters. Discuss your store requirements.",
		h1: "Custom Shopify storefronts",
		opening:
			"Need a Shopify storefront with a different way to browse products? I build custom themes around your catalogue. For EVoptix, I built a storefront from scratch and brought product filters onto the homepage.",
		problems: [
			{
				title: "Ready-made themes don't fit your catalogue",
				text: "A custom theme built from scratch around how your customers choose products, as I did for EVoptix.",
			},
			{
				title: "Shoppers can't find the right product quickly",
				text: "Product filters and browsing on the pages where people start, including the homepage.",
			},
			{
				title: "Your existing store needs changes",
				text: "Theme customisation and app integration on a live store, without starting again.",
			},
			{
				title: "You need tracking and automation",
				text: "Automation and tracking integrations, like those on the EVoptix store.",
			},
		],
		deliverables: [
			"Custom Shopify themes built without a ready-made theme",
			"Product filters and collection browsing",
			"Theme customisation on existing stores",
			"Shopify app integration",
			"Tracking and automation integrations",
			"Store setup for new brands",
		],
		exampleSlug: "evoptix",
		exampleNote: "A custom Shopify storefront built from scratch, with product filters on the homepage and tracking integrations.",
		inquiryTips: ["Your store URL, or a store you like", "Roughly how many products and collections you have", "Apps or tools the store must connect to"],
		cta: "Discuss my Shopify store",
	},
	{
		slug: "laravel-development",
		inquiry: "laravel",
		name: "Laravel applications & APIs",
		summary: "Web applications, dashboards and REST APIs built to your requirements, through testing and fixes.",
		seoTitle: "Laravel Application & API Development | Zeshan Saleem",
		seoDescription:
			"Laravel web applications, dashboards and REST APIs built to client requirements by Zeshan Saleem, a software engineer in Lahore, Pakistan.",
		h1: "Laravel applications, dashboards and APIs",
		opening:
			"When a website builder isn't enough, I build Laravel applications to your requirements: admin dashboards, client portals and REST APIs, carried through delivery, testing and fixes.",
		problems: [
			{
				title: "Your team runs on spreadsheets",
				text: "A Laravel dashboard with the records, roles and actions your team needs in one place.",
			},
			{
				title: "Two systems need to talk to each other",
				text: "REST APIs and integrations between your website, app and third-party services.",
			},
			{
				title: "You have a custom product idea",
				text: "A web application built from your requirements, delivered in stages you can test.",
			},
		],
		deliverables: ["Laravel web applications", "Admin dashboards", "REST APIs and integrations", "MySQL database design", "Testing and post-launch fixes"],
		exampleSlug: "scout-court",
		exampleNote: "A Laravel web application project from 2025.",
		inquiryTips: ["Who will use the application and what they need to do", "The data it stores and where that data comes from today", "Systems it must connect to, and any deadline"],
		cta: "Discuss my Laravel project",
	},
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

export type CaseStudySlug = "evoptix" | "invest-loft" | "scout-court";

export interface CaseImage {
	src: StaticImageData;
	alt: string;
	caption?: string;
}

export interface CaseStudy {
	slug: CaseStudySlug;
	name: string;
	platform: string;
	year: string;
	service: ServiceSlug;
	cardSummary: string;
	seoTitle: string;
	seoDescription: string;
	h1: string;
	intro: string;
	need: string;
	built: string[];
	visible: { title: string; text: string }[];
	/** Verified public URL. Leave undefined when the site can't be reached. */
	liveUrl?: string;
	liveLabel?: string;
	hero?: CaseImage;
	thumb?: CaseImage;
	gallery: CaseImage[];
	/** Shown on the page when evidence is still missing */
	pendingNote?: string;
	/** Thin pages stay out of the index until the content is confirmed */
	indexable: boolean;
	/** Designed cover used where no approved screenshot exists: domain plus verified highlights */
	cover: { domain: string; highlights: string[] };
	/** The problem the project had to solve */
	challenge?: string;
	/** How the work was approached, one paragraph each */
	approach: string[];
	role: string;
	stack: string[];
	/** Where the "visible features" were observed, shown under that chapter */
	visibleSource?: string;
}

export const caseStudies: CaseStudy[] = [
	{
		slug: "evoptix",
		name: "EVoptix",
		platform: "Shopify",
		year: "",
		service: "shopify-development",
		cardSummary: "A custom Shopify storefront built from scratch, with product filters on the homepage and tracking integrations.",
		seoTitle: "EVoptix Custom Shopify Storefront | Zeshan Saleem",
		seoDescription:
			"How Zeshan Saleem built the EVoptix Shopify storefront from scratch, without a ready-made theme, with product filters on the homepage and tracking integrations.",
		h1: "EVoptix: a custom Shopify storefront with homepage filters",
		intro: "EVoptix sells home and workplace EV chargers. I built its Shopify storefront from scratch, without a ready-made theme.",
		need: "A Shopify store that didn't depend on a ready-made theme, where shoppers could see products and narrow them down from the homepage.",
		built: [
			"The storefront theme, built from scratch without a ready-made theme",
			"Products and product filters on the homepage",
			"Automation and tracking integrations",
		],
		visible: [
			{ title: "Charger finder", text: "Three quick questions (where, power and cable) above the catalogue, with a button to show matching chargers." },
			{ title: "Filters beside the products", text: "Search, brand, power, cable, maximum price and MID meter filters next to the product grid." },
			{ title: "Product cards built for comparison", text: "Key specs, price with VAT and installation, and a compare option on each card." },
		],
		liveUrl: "https://evoptix.com/",
		liveLabel: "evoptix.com",
		hero: {
			src: evoptixFilters,
			alt: "EVoptix homepage with the charger finder and product filters above the first row of chargers",
			caption: "The EVoptix homepage: charger finder, category buttons, filters and the first product row. Captured 7 December 2026.",
		},
		thumb: { src: evoptixThumb, alt: "EVoptix homepage product filters beside the charger catalogue" },
		cover: { domain: "evoptix.com", highlights: ["Custom theme", "Homepage filters", "Tracking"] },
		challenge:
			"EV chargers differ by where they are installed, their power and their cable type. Shoppers need to compare those details before they buy, and a standard collection grid leaves them to work it out alone.",
		approach: [
			"Build the storefront from scratch instead of adapting a ready-made theme, so the layout could follow the way people choose a charger.",
			"Bring the products and the filters onto the homepage, so shoppers start narrowing the range on the first page they see.",
			"Add automation and tracking integrations to the store.",
		],
		role: "Shopify developer: custom theme, homepage filters and integrations",
		stack: ["Shopify", "Liquid", "JavaScript", "HTML & CSS", "Tracking integrations"],
		visibleSource: "Seen on the live homepage on 7 December 2026.",
		gallery: [{ src: evoptixFinder, alt: "EVoptix charger finder asking where the charger goes, its power and cable type", caption: "The charger finder sits directly above the catalogue." }],
		indexable: true,
	},
	{
		slug: "invest-loft",
		name: "Invest Loft",
		platform: "WordPress",
		year: "2023 – 2026",
		service: "wordpress-development",
		cardSummary: "Custom backend features for business listings and transactions on a platform for buying and selling profitable websites.",
		seoTitle: "Invest Loft WordPress Platform Development | Zeshan Saleem",
		seoDescription:
			"Zeshan Saleem's work on Invest Loft, a marketplace for profitable websites: custom listing and transaction features, performance work, hosting and migrations.",
		h1: "Invest Loft: listing and transaction features for a website marketplace",
		intro:
			"Invest Loft showcases profitable online businesses for sale. I worked on the platform part-time and remotely from July 2023 to November 2026.",
		need: "A platform that could present online businesses for sale, handle listings and transactions, and stay fast and reliable as it grew.",
		built: [
			"Custom backend features for business listings and transactions",
			"Performance and UX optimisation",
			"Domains, hosting and migrations",
		],
		visible: [
			{ title: "Business listings", text: "Listings that present each online business for sale." },
			{ title: "Transactions", text: "Backend features that support buying and selling through the platform." },
			{ title: "Buy, sell and valuation paths", text: "Separate routes for buyers and sellers, and a request form for a free site valuation." },
		],
		cover: { domain: "investloft.club", highlights: ["Business listings", "Transactions", "Performance & UX"] },
		challenge:
			"A marketplace for online businesses has to present each business clearly, support buying and selling, and stay fast and reliable as listings grow.",
		approach: [
			"Build custom backend features for business listings and transactions on WordPress, rather than relying only on off-the-shelf plugins.",
			"Improve performance and UX across the platform.",
			"Look after domains, hosting and migrations so the platform stayed online and up to date.",
		],
		role: "WordPress & web developer (part-time, remote), July 2023 – November 2026",
		stack: ["WordPress", "PHP", "MySQL", "JavaScript"],
		visibleSource: "Buy, sell and valuation paths seen in an archived copy of the homepage from October 2025.",
		gallery: [],
		pendingNote: "The public site could not be reached on 7 December 2026, so no live link is shown.",
		indexable: true,
	},
	{
		slug: "scout-court",
		name: "Scout Court",
		platform: "Laravel",
		year: "2025",
		service: "laravel-development",
		cardSummary: "A Laravel web application for a basketball community, with member accounts and sign-in, built in 2025.",
		seoTitle: "Scout Court Laravel Web Application | Zeshan Saleem",
		seoDescription: "Scout Court, a Laravel web application project by Zeshan Saleem from 2025.",
		h1: "Scout Court: a Laravel web application",
		intro: "Scout Court is a Laravel web application for a basketball community, which I worked on in 2025.",
		need: "",
		built: ["Laravel web application development"],
		visible: [{ title: "Member accounts", text: "Members sign in, or create an account, to access the basketball community." }],
		cover: { domain: "scoutcourt.com", highlights: ["Laravel", "Member accounts", "Community"] },
		approach: ["Develop the web application on Laravel. The details of my scope will be added once they can be shared."],
		role: "Laravel developer (project, 2025)",
		stack: ["Laravel", "PHP", "MySQL"],
		visibleSource: "Seen on the public sign-in page in February 2026.",
		gallery: [],
		pendingNote: "A fuller write-up, with approved or redacted screens, will be added once the project scope can be shared.",
		indexable: false,
	},
];

export const getCaseStudy = (slug: string) => caseStudies.find((item) => item.slug === slug);

/* ------------------------------------------------------------------ */
/* Experience, education and credentials (résumé, Dec 2026)            */
/* ------------------------------------------------------------------ */

export interface Role {
	role: string;
	company: string;
	arrangement: string;
	period: string;
	summary: string;
}

export const currentRoles: Role[] = [
	{
		role: "Web Software Engineer",
		company: "Sxopehit",
		arrangement: "Main role · Pakistan",
		period: "Feb 2025 – present",
		summary: "Software engineering, IT management, technical solutions and problem solving for the company's web platforms and client work.",
	},
	{
		role: "Web Developer (Laravel / PHP)",
		company: "Stellar Technologies",
		arrangement: "Part-time · Hybrid",
		period: "Mar 2025 – present",
		summary: "Project-based web applications, APIs and dashboards built to client requirements, through delivery, testing and fixes.",
	},
	{
		role: "Full-Stack WordPress & Web Developer",
		company: "Autofocuss Marketing (India)",
		arrangement: "Remote",
		period: "Jun 2023 – present",
		summary: "Responsive websites with WordPress, PHP and Webflow; custom themes and plugins; hosting, migrations and domains; automation workflows and payment integrations.",
	},
	{
		role: "Lead Generation Specialist",
		company: "Go Task-Free",
		arrangement: "Remote",
		period: "Nov 2026 – present",
		summary: "Lead research for US businesses, GoHighLevel and LeadBuddy CRM setup, and LinkedIn and email outreach.",
	},
];

export const previousRoles: Role[] = [
	{
		role: "CMS Developer & Associate Team Lead",
		company: "Dynamasstech",
		arrangement: "Lahore",
		period: "Aug 2025 – Dec 2025",
		summary: "Website development and management across client projects.",
	},
	{
		role: "WordPress, PHP, Shopify / Laravel Developer",
		company: "Pak Champ Soft Pvt Ltd",
		arrangement: "On-site",
		period: "May 2025 – Nov 2026",
		summary: "WordPress and PHP websites, Shopify store setup, theme customisation and app integration, and Laravel web applications.",
	},
	{
		role: "WordPress & Web Developer",
		company: "Invest Loft",
		arrangement: "Part-time · Remote",
		period: "Jul 2023 – Nov 2026",
		summary: "Custom backend features for business listings and transactions, performance and UX work, domains, hosting and migrations.",
	},
	{
		role: "WordPress Developer",
		company: "C-Zone",
		arrangement: "Rahim Yar Khan",
		period: "Sep 2021 – Sep 2022",
		summary: "WordPress development and customisation, website testing and website management.",
	},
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
	{ name: "Experience Certificate", issuer: "Sxopehit", date: "Software Engineer, 1 Feb 2025 – 31 Jan 2026" },
];

export const skillGroups = [
	{ name: "CMS & e-commerce", items: ["WordPress", "Custom themes & plugins", "WooCommerce", "Shopify", "Elementor", "Webflow", "Payment gateways"] },
	{ name: "Languages & frameworks", items: ["PHP", "Laravel", "JavaScript", "jQuery", "HTML5", "CSS3", "Bootstrap", "REST APIs", "MySQL", "Git"] },
	{ name: "Operations", items: ["Performance optimisation", "Technical SEO", "Website migration", "Domains & hosting", "QA & testing"] },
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
	"1105social.com", "advantage.se", "advokatdoldafel-premium-website.vercel.app", "advokatdoldafel.se", "anchilex.com",
	"autofocuss.co.uk", "autofocuss.com", "autofocuss.in", "betriebseinrichtung.de", "clearearservices.co.uk",
	"copperessentials.com", "corva.co.uk", "danielrazcoaching.com", "doctorlavine.com", "doctorvivekgaur.com",
	"earcare.dynamasstech.com", "easyboba.in", "ecopure-reinigungen.ch", "electricmiles.com", "elegantnestinterior.com",
	"fuzzlpet.com", "industrialpalm.com", "islamicschoolers.com", "itechsole.com", "mazisupplements.com",
	"nazirestate.com", "pakreport.pk", "prestigeride.vercel.app", "pureclinic.ittechsole.com", "quranio.com",
	"raisleep.com.au", "rooted-state.com", "sabakutours.com", "sapphire-hair.ca", "shreejiibottle.in", "step-up.earth",
	"studiors.in", "sxopehit.vercel.app", "tambi.in", "theworldofhsy.com", "titanlandscapeimprovement.com",
	"toyotavigo.com", "trading-website-sooty-beta.vercel.app", "ugc.autofocuss.in", "windsorhandy.com",
]);

// Staging copies, unnamed development stores and hiring assessments are kept out of the public archive.
// They are still counted in the résumé figure; see the handoff notes.
const rawArchive: [string, ArchiveCategory, string?][] = [
	["workstaff360.com", "WordPress"],
	["1105social.com", "Shopify"],
	["nazirestate.com", "Local websites"],
	["sxrlabs.com", "WordPress"],
	["pakdigitalnews.com", "Local websites"],
	["autofocuss.in", "WordPress"],
	["sapphire-hair.ca", "Shopify"],
	["pakreport.pk", "Local websites"],
	["autofocuss.com", "WordPress"],
	["rooted-state.com", "Shopify"],
	["pakistanstories.pk", "Local websites"],
	["autofocuss.co.uk", "WordPress"],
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
	["prestigeride.vercel.app", "WordPress"],
	["trading-website-sooty-beta.vercel.app", "WordPress"],
	["elegantnestinterior.com", "WordPress"],
	["sxopehit.vercel.app", "WordPress"],
	["advantage.se", "WordPress"],
	["advokatdoldafel-premium-website.vercel.app", "WordPress"],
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
