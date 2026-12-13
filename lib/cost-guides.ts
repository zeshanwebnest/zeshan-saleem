import { getReadingStats, type EnrichedBlogPost } from "./blog-posts";
import { pricing } from "./content";

type CostGuideDraft = Omit<EnrichedBlogPost, "wordCount" | "readMinutes"> & { path: string; seoTitle: string; relatedSlugs: string[] };

const date = "2026-12-13";
const dateLabel = "13 December 2026";
const websitePrice = "$" + pricing.rates.wordpressWebsite.amount;
const fixesRate = "$" + pricing.rates.hourly.amount + "/hr";
const storePrice = "$" + pricing.rates.shopifyStore.amount;
const themePrice = "$" + pricing.rates.shopifyTheme.amount;
const speedPrice = "$" + pricing.rates.speedOptimization.amount;
const careRows = Object.values(pricing.care.tiers).map(({ name, monthly }): [string, string] => [name + " care plan", "$" + monthly + "/month"]);

const wordpress = {
	slug: "wordpress-website-cost",
	path: "/wordpress-website-cost",
	seoTitle: "How Much Does a WordPress Website Cost? (2026) — Zeshan Saleem",
	title: "How much does a WordPress website cost?",
	description: "Compare DIY, freelancer, and agency costs for a WordPress website. See my starting rates, recurring expenses, and what affects a project quote.",
	category: "WordPress",
	keywords: ["WordPress website cost", "WordPress development pricing", "cost to build a WordPress website"],
	date,
	dateLabel,
	dateModified: date,
	service: "wordpress-development",
	relatedSlugs: ["wordpress-redesign-vs-rebuild-vs-migration", "domain-and-hosting-basics-for-wordpress", "wordpress-website-maintenance-checklist"],
	keyPoints: [
		"My WordPress business websites start at " + websitePrice + " USD for an agreed scope.",
		"Set aside a separate budget for hosting, domain renewal, and any paid plugins your site needs.",
		"Compare quotes using the same pages, features, content, and handover requirements.",
	],
	intro: "The cost depends on what visitors need to do and who will do the work. A simple site can introduce your business and send inquiries through one form. A store needs product data, payments, shipping, and checkout testing. A redesign may also need to preserve pages and search traffic from the old site. Start by separating the work to launch from the bills you will pay to keep the site running.",
	sections: [
		{
			heading: "Typical WordPress website cost ranges",
			paragraphs: [
				"The figures below are approximate examples in USD for budgeting. The DIY row shows subscription costs for a hosted builder, the freelancer row shows a marketplace labor rate, and the agency row shows a project range. They cover different work and come from different sources, so use them to frame a conversation about scope.",
				[
					"The builder figure uses WordPress.com paid tiers billed annually. Upwork reports marketplace rates for WordPress developers, and most web design projects reviewed by Clutch cost under $10,000. See the published figures in ",
					{ href: "https://wordpress.com/pricing/", label: "WordPress.com plans" },
					", ",
					{ href: "https://www.upwork.com/resources/upwork-hourly-rates/", label: "Upwork hourly rates" },
					", and ",
					{ href: "https://clutch.co/web-designers/pricing", label: "Clutch web design pricing" },
					".",
				],
				"To translate an hourly estimate into a budget, a 40-hour project at the rates below would run about $600 to $1,120 for labor. Forty hours is an example for the arithmetic. Content entry, revisions, or a migration can change the hours substantially.",
			],
			table: {
				headers: ["Approach", "Typical range in USD", "What to budget for"],
				rows: [
					["DIY builder", "$4 to $45 per month, billed yearly", "Paid WordPress.com plans, before tax. You handle the setup, design, and content."],
					["Freelancer", "$15 to $28 per hour", "Typical Upwork WordPress rates. Ask for estimated hours or a fixed scope."],
					["Agency", "$2,000 to $100,000 per project", "Clutch’s broad web design range. Team, scope, and deliverables vary."],
				],
			},
		},
		{
			heading: "My WordPress rates",
			paragraphs: [
				[
					"My starting rate is for a scoped business website. It includes WordPress setup, a responsive layout, and testing before launch. I confirm which pages, features, and revisions the quote includes after reviewing your brief. See ",
					{ href: "/pricing", label: "my full pricing and quote details" },
					" for how I scope the work.",
				],
				[
					"My ",
					{ href: "/services/wordpress-care-plans", label: "monthly WordPress care plans" },
					" cover ongoing maintenance. Basic covers updates, backups, security checks, and uptime monitoring. Growth adds small content and design changes, speed checks, and a monthly report. Pro adds priority support, more time for changes, and conversion and SEO checks.",
				],
			],
			table: {
				headers: ["Work", "My rate in USD"],
				rows: [
					["WordPress business website", "From " + websitePrice],
					["Small fixes and tasks", fixesRate],
					...careRows,
				],
			},
		},
		{
			heading: "What affects the build quote?",
			paragraphs: [
				"List the pages you need for launch and the action each should support. A useful brief describes what customers must find, what staff need to edit, and any work someone has already done.",
			],
			bullets: [
				"Pages and templates. Ten service pages that share one layout take a different amount of work than ten pages with their own layouts. List the pages that need a different structure or behavior.",
				"Design. A theme that already fits your brand can shorten setup. Custom templates, extra review rounds, accessible interactions, and mobile layouts all take time to design and test.",
				"WooCommerce. Count product types and variations. Include payment methods, shipping zones, taxes, and order emails so checkout can be tested with realistic orders.",
				"Integrations. Explain what your forms must send to a CRM, calendar, or email platform. A form that routes inquiries by location takes more setup than one that sends to a shared inbox.",
				"Content and migration. Say whether copy and images are ready, how much old content needs moving, and which addresses need redirects. Keeping those decisions visible helps both sides estimate the work.",
			],
		},
		{
			heading: "Recurring and overlooked costs",
			paragraphs: [
				"Hosting and the domain belong in the operating budget. With self-hosted WordPress you generally pay the host and registrar separately. A hosted builder can bundle hosting with its subscription. Check the renewal price and term, especially if the first year includes a discount or a domain.",
				"Premium plugins and themes may need license renewals for updates or support. Check the renewal cost of booking, multilingual, or commerce extensions before committing to them. Business email, payment processing, and ongoing maintenance can also have their own bills. Put the vendor, renewal date, and account owner next to each item.",
			],
		},
		{
			heading: "Timeline and handover",
			paragraphs: [
				[
					"Plan for a few weeks as a rough starting allowance for a small site with ready content and quick approvals. Custom designs, integrations, and migrations take longer to review and test. My ",
					{ href: "/services/wordpress-development", label: "WordPress development service" },
					" explains how I scope websites, themes, and plugins.",
				],
				[
					"I confirm milestones and the timeline with the quote. Typically we agree on the page list, review the layout, test forms and mobile pages, and move from staging to the live domain. My ",
					{ href: "/wordpress-developer", label: "WordPress project examples" },
					" show the kinds of work I take on.",
				],
			],
		},
	],
	faqs: [
		{ question: "How much does a basic WordPress business website cost?", answer: "My business website projects start at " + websitePrice + " USD. The final quote depends on the pages, layout, and functionality. Hosting, a domain, and any paid licenses belong in your budget as separate items." },
		{ question: "When does a lower-cost website make sense?", answer: "A template can suit a business with a few pages, ready content, and one clear contact action. A higher budget is easier to justify when you need distinct layouts, a store, bookings, or integrations that must work together." },
		{ question: "How do payment milestones work?", answer: "I agree the scope, fixed quote, and payment milestones before the project begins. You can pay by PayPal or bank transfer. The quote spells out when each payment is due." },
		{ question: "Who owns the finished site?", answer: "You own your website, domain, and the code I write for your project. Keep hosting and domain accounts in your business name, and check third-party theme or plugin terms for renewal and transfer details." },
		{ question: "Do you work during US business hours?", answer: "I work remotely from Lahore with daily overlap during US business hours. We can use that window for calls and reviews and share written updates between meetings." },
	],
} satisfies CostGuideDraft;

const shopify = {
	slug: "shopify-store-cost",
	path: "/shopify-store-cost",
	seoTitle: "How Much Does a Shopify Store Cost? (2026) — Zeshan Saleem",
	title: "How much does a Shopify store cost?",
	description: "Budget for a Shopify store in USD, including platform fees, themes, apps, ongoing care, and my starting prices for development and speed optimization.",
	category: "Shopify",
	keywords: ["Shopify store cost", "Shopify development pricing", "cost to build a Shopify store"],
	date,
	dateLabel,
	dateModified: date,
	service: "shopify-development",
	relatedSlugs: ["custom-shopify-theme-vs-ready-made-theme", "shopify-store-customization-guide", "how-a-custom-shopify-theme-is-built"],
	keyPoints: [
		"My Shopify store setup starts at " + storePrice + " USD. Shopify subscription extra.",
		"Budget separately for a paid theme, apps, and payment processing if those apply to your store.",
		"Prepare your product catalog and shipping rules before requesting a quote.",
	],
	intro: "Budget for the build and the bills that start when you open the store. Setup covers the work of configuring products, collections, the theme, and key shopping flows. Platform fees, theme licenses, and apps come from separate providers or charges. Before comparing quotes, write down which costs are one-time, which recur, and which rise with sales. That gives you a better picture of the first year than the build price alone.",
	sections: [
		{
			heading: "Shopify subscription and payment fees",
			paragraphs: [
				"The Shopify subscription is extra. You pay Shopify for your plan, including storefront hosting, separately from my development quote. The table shows published U.S. rates in USD for the main online store plans as of December 13, 2026. The annual column shows the monthly equivalent when paying yearly. It excludes introductory discounts and does not show what is charged at checkout for the full term.",
				[
					"Check the live plan price for your location and billing term before you subscribe. Payment processing adds a cost per order, and third-party transaction fees can apply if you use an outside payment provider. Compare the per-order charges and features as well as the subscription on ",
					{ href: "https://www.shopify.com/pricing", label: "Shopify’s current pricing" },
					".",
				],
			],
			table: {
				headers: ["Shopify plan", "Pay monthly", "Pay yearly"],
				rows: [
					["Basic", "$39/mo", "$29/mo equivalent"],
					["Grow", "$105/mo", "$79/mo equivalent"],
					["Advanced", "$399/mo", "$299/mo equivalent"],
				],
			},
		},
		{
			heading: "Free, premium, and custom themes",
			paragraphs: [
				[
					"Check product, collection, cart, and navigation layouts before buying a theme. Preview it on a phone using products close to yours. The theme store lists both free and paid options, and license prices vary by theme. Browse the ",
					{ href: "https://themes.shopify.com/", label: "Shopify Theme Store" },
					" for current options.",
				],
			],
			bullets: [
				"Free theme. A good starting point when its layouts fit your catalog. Allow time to set up your branding, navigation, and product content, and to test the buying flow.",
				"Premium theme. A separate license fee can buy layouts or built-in features you would otherwise need to add. Check the demo for the features you will actually use and confirm the license terms.",
				"Custom theme. Ask for a scoped quote when your store needs its own templates or a different way for shoppers to compare products. Customizing an existing theme is a separate option when only some sections need to change.",
			],
		},
		{
			heading: "My Shopify development prices",
			paragraphs: [
				[
					"The setup rate covers an agreed scope for theme and store configuration, product and collection structure, and testing. My ",
					{ href: "/services/shopify-development", label: "Shopify development service" },
					" covers custom storefront work such as filters, new theme sections, and store integrations. I confirm a fixed quote once I know which work you need.",
				],
				[
					"Setup, theme customization, and speed work are scoped separately. You can add a ",
					{ href: "/services/shopify-care-plans", label: "Shopify care plan" },
					" for ongoing support. See ",
					{ href: "/pricing", label: "all rates in USD" },
					" for what is included.",
				],
			],
			table: {
				headers: ["Work", "My rate in USD"],
				rows: [
					["Shopify store setup", "From " + storePrice],
					["Theme customization", "From " + themePrice],
					["Speed optimization", "From " + speedPrice],
					...careRows,
				],
			},
		},
		{
			heading: "Apps and other costs to budget for",
			paragraphs: [
				"Some apps bill monthly, some charge by usage, and others have a one-time fee. For example, a reviews app and an email platform may bill on different schedules. List each app, why you need it, and what it costs at your expected order or subscriber volume. Include apps used for migration if you need them only for launch.",
				[
					"Check renewal dates and billing arrangements when reviewing the store after launch. Some providers bill outside Shopify, so your Shopify invoice may show only part of the cost. Domain registration or renewal, photography, and shipping tools can also add separate expenses. See ",
					{ href: "https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/app-charges", label: "Shopify’s guide to app charges" },
					".",
				],
			],
		},
		{
			heading: "What changes the quote and timeline?",
			paragraphs: [
				[
					"Tell me how many products and variants you have, which data is ready, and how people should find the right product. A clean catalog with one product layout takes different work from a migration with many product types. My ",
					{ href: "/shopify-developer", label: "Shopify storefront projects" },
					" show examples of this scope.",
				],
				"For a new store, agree who prepares the product data, approves the theme preview, and places test orders. For a migration, schedule final imports and redirect checks around your trading hours. I confirm what needs to be ready for each milestone before we set a launch date.",
			],
			bullets: [
				"Catalog and migration. Missing images, inconsistent variants, redirects, or multiple inventory feeds add preparation and checks.",
				"Theme and discovery. Additional templates, comparison features, or filters need separate design and testing.",
				"Operations. Shipping rules, tax settings, payment methods, and integrations need realistic test orders. List each market you intend to sell in at launch.",
			],
		},
	],
	faqs: [
		{ question: "What does the " + storePrice + " starting rate cover?", answer: "The starting rate is for a scoped Shopify store setup with theme configuration, product and collection structure, and checkout testing. I confirm the deliverables and project milestones after reviewing your brief." },
		{ question: "Does your quote include the Shopify subscription?", answer: "Shopify subscription extra. You pay Shopify directly for the plan. Paid theme licenses, paid apps, and processing fees also have their own costs where applicable." },
		{ question: "Can I launch with a free theme?", answer: "Yes. A free theme can work when the built-in layouts fit the catalog and shopping flow. I review gaps before recommending custom work or a paid theme." },
		{ question: "Who owns the store and how do I pay?", answer: "You control the Shopify account and domain. I confirm the fixed quote and milestones before starting. Project payments can be made by PayPal or bank transfer." },
		{ question: "Can I add store care after launch?", answer: "Yes. You can choose a monthly plan for ongoing maintenance. If you only need a specific theme change or a speed audit, I can scope that separately." },
	],
} satisfies CostGuideDraft;

export const costGuides = {
	wordpress: { ...wordpress, ...getReadingStats(wordpress) },
	shopify: { ...shopify, ...getReadingStats(shopify) },
};
