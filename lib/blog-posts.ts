// Articles for the blog. Each one covers a skill or task from Zeshan Saleem's work, and links to the related service page.

import { pricing, type ServiceSlug } from "./content"

type BlogLink = { href: `/${string}` | `https://${string}`; label: string }
type BlogParagraph = string | [string, ...(string | BlogLink)[]]

export interface BlogSection {
	heading: string
	paragraphs: BlogParagraph[]
	/** Optional bullet list shown after the paragraphs */
	bullets?: string[]
	table?: { headers: string[]; rows: [string, ...string[]][] }
}

export type BlogCategory = "Shopify" | "WordPress" | "Laravel" | "Website care"

export interface BlogFaq {
	question: string
	answer: string
}

export interface BlogPost {
	slug: string
	title: string
	description: string
	keywords: string[]
	date: string
	dateLabel: string
	dateModified?: string
	showUpdatedDate?: boolean
	relatedPostCopy?: Record<string, { title: string; description: string }>
	readMinutes: number
	intro: string
	sections: BlogSection[]
	/** Related service and default inquiry destination */
	service?: ServiceSlug
	ctaService?: ServiceSlug
	schemaType?: "Article"
}

export interface EnrichedBlogPost extends BlogPost {
	category: BlogCategory
	wordCount: number
	dateModified: string
	/** Short answer-first summary shown above the article (good for readers and search snippets) */
	keyPoints: string[]
	faqs: BlogFaq[]
	/** Case study the article refers to, if any */
	caseStudy?: string
}

const { basic, growth, pro } = pricing.care.tiers

const rawPosts: BlogPost[] = [
	{
		slug: "wordpress-vs-shopify-which-platform-to-choose",
		service: "wordpress-development",
		title: "WordPress vs Shopify: Which Platform Should Your Business Choose?",
		description: "WordPress vs Shopify for business. Compare US build costs, ongoing expenses, checkout, SEO and maintenance before you choose a platform or plan a move.",
		keywords: ["WordPress vs Shopify", "WordPress or Shopify for business", "WordPress vs Shopify cost", "which is better WordPress or Shopify"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		dateModified: "2026-12-19",
		showUpdatedDate: true,
		relatedPostCopy: {
			"how-to-hire-a-wordpress-developer": {
				title: "What to Check When Choosing a WordPress Developer",
				description: "Learn what to ask, what to look for in past projects and what to include in your brief before agreeing to a project.",
			},
		},
		readMinutes: 0,
		intro: "Start with what a visitor should do on a normal day. A practice that earns inquiries from service pages needs a different site from a brand that ships products across the US. For this comparison, WordPress means the self-hosted version, with WooCommerce added when the business needs a store. Shopify means the hosted commerce platform. Both can publish pages and sell products, and both can become expensive when the project depends on workarounds.",
		sections: [
			{
				heading: "WordPress vs Shopify at a glance",
				paragraphs: [
					"The comparison below assumes you want a site your team can operate after launch. For each platform, check what comes with the base setup, what you would buy separately, and who will take responsibility for keeping it working.",
				],
				table: {
					headers: ["Factor", "WordPress", "Shopify"],
					rows: [
						["Best for", "Service businesses, publishers and sites with custom content or workflows.", "Product-first stores that want hosted commerce and a ready checkout."],
						["Upfront build", "Templates, content, hosting setup and any WooCommerce configuration.", "Theme setup, catalog, shipping and payment setup, and custom sections."],
						["Monthly cost", "Hosting, support and any recurring plugin or theme licenses.", "A Shopify subscription, any recurring apps and optional support."],
						["Hosting and security", "Choose a host and confirm who handles backups, recovery and site security.", "Shopify runs the hosting and platform. Your team still manages account access and apps."],
						["Upkeep", "Keep WordPress, plugins and themes current and test updates.", "Shopify maintains the core platform. Review theme changes, app permissions and integrations."],
						["SEO and content", "Flexible page types, URLs, editorial layouts and schema implementations.", "Built-in pages and blog, standard storefront URL patterns and theme-level SEO options."],
						["Store features", "WooCommerce adds a catalog, orders and checkout. Extensions cover specialist workflows.", "Catalog, inventory, orders and checkout are built in. Apps extend them."],
						["Checkout control", "WooCommerce allows deeper changes, subject to gateway compatibility and testing.", "Standard branding tools are available. Advanced checkout changes depend on the plan."],
						["Scaling", "Match hosting and caching to traffic, catalog size and extension workload.", "Shopify handles platform hosting. Check theme performance and integration limits."],
						["Portability", "Move the site files and database. Check whether licenses transfer.", "Export supported records. Plan to rebuild platform-specific themes, apps and checkout elsewhere."],
					],
				},
			},
			{
				heading: "When WordPress makes sense",
				paragraphs: [
					[
						"WordPress is a content management system. It suits businesses that publish a lot of information, such as service pages, blog articles, case studies and lead forms. If you need bookings, memberships or a simple online store, a ",
						{ href: "/wordpress-developer", label: "WordPress developer who builds custom sites" },
						" can help decide what belongs in the theme and what needs a plugin.",
					],
					"WordPress makes sense when the site needs several kinds of content, such as locations, services, team profiles and guides. Reusable templates can give your staff a consistent way to publish those pages. Decide up front who will edit each type of content and what should stay fixed across the site.",
					[
						"If you sell products alongside that content, ",
						{ href: "/services/woocommerce-development", label: "WooCommerce development services" },
						" can cover catalog structure, checkout and shipping. Check your most complicated payment, booking or membership flow early. The ongoing effort often depends more on that workflow than on how many public pages you build.",
					],
					[
						"You choose the host and have access to the site files and database. Before agreeing to a ",
						{ href: "/services/wordpress-development", label: "WordPress website build or redesign" },
						", assign ownership for updates, backups and recovery. Test changes in staging, especially on a store or a site that accepts bookings or form submissions.",
					],
				],
			},
			{
				heading: "When Shopify makes sense",
				paragraphs: [
					"Shopify suits a team that spends more time managing products and orders than publishing editorial content. Start with the everyday work your team has to do. Add a product with multiple sizes, split stock between locations, apply a discount and process a refund. Test those tasks with realistic data before committing to a theme.",
					[
						"The trade-offs are a monthly subscription and apps that add cost as your needs grow. For unusual catalog layouts or shopping flows, ask a ",
						{ href: "/shopify-developer", label: "Shopify developer familiar with theme code" },
						" which changes can be made in the theme and which need an app.",
					],
					[
						"When scoping a ",
						{ href: "/services/shopify-development", label: "Shopify storefront build" },
						", separate product discovery and theme design from checkout requirements. Standard checkout branding is available on eligible plans, while certain changes on the information, shipping and payment steps require Shopify Plus. Confirm any delivery restrictions, account rules or other requirements with ",
						{ href: "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations", label: "Shopify’s checkout customization guidance" },
						" before approving a build.",
					],
				],
			},
			{
				heading: "WordPress vs Shopify costs in the US",
				paragraphs: [
					"Put the proposed build and the cost to operate it in the same estimate. Separate setup from recurring charges and check renewal rates after introductory terms. The table lists approximate budget factors. Actual third-party charges depend on the provider, plan, billing period, country and the features you select.",
					[
						`My starting prices in USD are $${pricing.rates.wordpressWebsite.amount} for a WordPress business website, $${pricing.rates.shopifyStore.amount} for a Shopify store and $${pricing.rates.shopifyTheme.amount} for Shopify theme customization. A WooCommerce build is scoped after reviewing the catalog and checkout. My small-fix rate is $${pricing.rates.hourly.amount}/hr, care plans are $${basic.monthly}/$${growth.monthly}/$${pro.monthly}/mo, and speed optimization starts at $${pricing.rates.speedOptimization.amount}. See `,
						{ href: "/pricing", label: "published rates and what a project quote includes" },
						".",
					],
					[
						"Use the ",
						{ href: "/wordpress-website-cost", label: "WordPress website cost guide" },
						" to compare hosting, plugins and build scope, and the ",
						{ href: "/shopify-store-cost", label: "Shopify store cost guide" },
						" to separate the subscription, theme and app costs. For payment gateways, check processing charges against your expected order volume and see ",
						{ href: "https://help.shopify.com/en/manual/your-account/manage-billing/billing-charges/types-of-charges/third-party-charges/third-party-transaction-fees", label: "Shopify’s rules for additional transaction fees" },
						" if you plan to use an external provider.",
					],
				],
				table: {
					headers: ["Cost factor", "WordPress estimate", "Shopify estimate"],
					rows: [
						["Build and setup", "Budget for page templates, design, content and the store features you want.", "Budget for theme setup, product data, collections and any custom sections."],
						["Hosting and domain", "Compare hosting capacity, backup terms and domain renewal.", "Hosting comes with the subscription. Budget for the domain separately."],
						["Themes and add-ons", "Allow for paid themes, booking plugins or store extensions and renewals.", "Allow for any paid theme, recurring apps and usage-based app charges."],
						["Payment fees", "Check the gateway’s processing and any recurring extension fees.", "Check processing fees and whether Shopify charges a separate platform fee for your setup."],
						["Support", "Plan time or support for updates, recovery and plugin troubleshooting.", "Plan time or support for catalog work, app reviews and theme testing."],
					],
				},
				bullets: [
					"First-year worksheet. Add the build, domain, recurring bills for the first year, platform or gateway fees at your expected sales volume, and any migration or maintenance work.",
					"Renewal check. Compare the same setup for year two, including annual licenses and any subscription rate changes already listed in the estimate.",
					"Budget trade-off. Price your two most expensive requirements individually. A store app or a booking workflow that affects every order can matter more than the base plan.",
				],
			},
			{
				heading: "How to make the decision",
				paragraphs: [
					"List your three most important customer actions and walk through each on a phone. A local service business may need someone to find a location, read about a service and submit a form. A product business may need a shopper to filter a catalog, check delivery and pay. Pick the platform that supports those actions with a setup your team can operate.",
					"Include whoever manages orders or edits content in the review. Give them a task they will repeat every week, such as updating a price or publishing a case study. Their experience exposes friction that a demo rarely shows. The matrix gives a starting point for common business types.",
				],
				table: {
					headers: ["Business type", "Start with", "Why"],
					rows: [
						["Local service business", "WordPress", "Give services and locations their own pages and route inquiries to the right team."],
						["Content or blog-led", "WordPress", "Use more flexible editorial templates, categories and reusable content."],
						["DTC product store", "Shopify", "Start with a hosted checkout, inventory and order tools for direct sales."],
						["Large catalog", "Shopify first", "Test the biggest product groups, filters and stock sync against real catalog data."],
						["Memberships or bookings", "WordPress first", "Model time slots or access rules around your site using suitable extensions."],
						["Multilingual business", "By priority", "Start with Shopify for a store with localized catalogs, or WordPress for a content-led site with translated sections."],
					],
				},
			},
			{
				heading: "SEO, speed and control over URLs",
				paragraphs: [
					"Both platforms can publish indexable pages with titles, descriptions, canonical tags and a sitemap. WordPress gives you more choice over permalink structures and editorial layouts. Shopify lets you edit handles within its standard product, collection and blog paths. Check which paths are important to keep before moving a site, especially if past campaigns or other websites link to them.",
					"WordPress usually gives editorial teams more options for detailed content types and archives. Shopify can handle a store blog and supporting pages, so a product business can keep buying guides with its catalog. Use distinct titles and helpful internal links, and check for duplicate pages generated by filters, variants or translations.",
					"Structured data depends on what the theme, plugin or app outputs. Compare the rendered page with what users see. Watch for duplicate product schema when a theme and an app both add it, and validate the pages that matter before launch. Structured data can help search engines interpret a page, and rankings still depend on factors beyond the platform.",
					"Measure a homepage, a typical landing page and your busiest product or service template on mobile. Large images, tracking scripts, theme code and third-party integrations affect either platform. On WordPress, hosting and cache behavior also deserve attention. Fix the problems a visitor actually encounters before comparing platform scores.",
				],
			},
			{
				heading: "When to use both or switch platforms",
				paragraphs: [
					"Keep WordPress for the main site and add Shopify for the store when your existing articles, services or lead forms serve a distinct purpose. For example, the main domain can host your educational content and a shop subdomain can handle product pages and checkout. Match the branding and navigation, give each product a primary page, and test tracking and consent across the two sites. Two systems also mean two sets of changes to coordinate.",
					[
						"If you decide to use Shopify for selling, ",
						{ href: "/blog/custom-shopify-theme-vs-ready-made-theme", label: "compare custom and ready-made Shopify themes" },
						" before paying for one.",
					],
					[
						"If the store itself needs to move, use a ",
						{ href: "/services/woocommerce-to-shopify-migration", label: "WooCommerce to Shopify migration plan" },
						" to define what happens to products, customers, orders and old URLs. For a site that should stay on WordPress while moving hosts or domains, see ",
						{ href: "/services/wordpress-migration", label: "WordPress site migration services" },
						". Plan the launch window around the last orders or updates on the old site.",
					],
					[
						"Create a map from old addresses to their closest new equivalents, check permanent redirects, update internal links and submit the new sitemap. Monitor important landing pages and indexing after launch. ",
						{ href: "https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes", label: "Google’s site move guidance" },
						" explains how search engines discover changed URLs over time.",
					],
				],
			},
			{
				heading: "Common mistakes before you pay for a build",
				paragraphs: [
					[
						"Write down who checks the site after a theme or extension update. The ",
						{ href: "/blog/wordpress-website-maintenance-checklist", label: "WordPress maintenance checklist" },
						" is a useful starting point for assigning backups, updates and checks. For Shopify, give someone responsibility for reviewing app permissions, theme changes and checkout after updates.",
					],
					[
						"If the choice is still close, ",
						{ href: "/contact", label: "send me your site or store brief" },
						" with your essential workflows, who will manage the site and when you want to launch. Those details make the platform decision and estimate easier to compare.",
					],
				],
				bullets: [
					"Choosing based on a theme demo. Test your actual product data, navigation and buying or booking flow before paying for a theme.",
					"Ignoring app and plugin renewals. List what each tool adds, what it costs to keep, and whether two tools solve the same problem.",
					"Leaving maintenance unassigned. Name an owner for account access, testing and recovery so a broken integration has someone to fix it.",
					"Treating migration as a visual refresh. Inventory important URLs, products and customer records before redesigning or moving a live site.",
				],
			},
		],
	},
	{
		slug: "shopify-store-customization-guide",
		service: "shopify-development",
		schemaType: "Article",
		title: "Shopify Store Customization Guide",
		description: `Plan Shopify store customization for themes, product pages, carts, and checkout. Learn what your plan allows. Theme customization starts at $${pricing.rates.shopifyTheme.amount}.`,
		keywords: ["Shopify customization", "Shopify store customization", "customize Shopify theme", "Shopify product page optimization"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		dateModified: "2026-12-15",
		readMinutes: 0,
		intro: "Shopify store customization includes changes to your storefront layout, product information, navigation, cart, and supported checkout settings. The right change depends on the problem your shoppers face. A clearer size guide is a different project from a product finder for a large catalog. This guide explains which work fits your current theme, when an app helps, and what to test before publishing.",
		sections: [
			{
				heading: "Start with the theme and your brand",
				paragraphs: [
					"Choose a theme that fits your product type, then adjust colors, fonts, and spacing in the theme editor. Keep the number of styles manageable so new pages feel consistent. Upload logos at the right size and check the mobile header before adding features.",
					[
						"Try a few real products in a preview. A theme can look good in a demo and still make it hard to compare your variants. Decide what shoppers need to do first, then ",
						{ href: "/blog/custom-shopify-theme-vs-ready-made-theme", label: "compare ready-made and custom Shopify themes" },
						".",
					],
					"Write down the page, the problem, and the action you want to make easier. If shoppers ask the same sizing question, put the answer near the size picker and check it on a phone. That gives you a concrete change to review before you spend time redesigning the whole page.",
				],
			},
			{
				heading: "Theme edits, a custom theme, or an app?",
				paragraphs: [
					[
						"Start with the least work that solves the problem. My ",
						{ href: "/services/shopify-development", label: "Shopify development service" },
						" covers changes to an existing theme as well as custom storefront builds. Each option carries different costs after launch.",
					],
				],
				bullets: [
					"Customize the existing theme for changes such as a new product section, a clearer cart, or an announcement bar. Your team keeps working in a familiar editor.",
					"Build a custom theme when you need a different structure across many templates, such as guided product selection. Plan for design, development, testing, and future updates.",
					"Use an app when you need ongoing functionality such as reviews or a bundle workflow. Check theme compatibility, monthly or usage charges, and what happens to stored data if you remove it.",
				],
			},
			{
				heading: "Homepage and collection improvements",
				paragraphs: [
					[
						"Give the homepage a clear route into your catalog. An announcement bar can flag a delivery deadline, and a curated collection can help shoppers start browsing. For products that differ by size, power, or compatibility, see how to plan ",
						{ href: "/blog/shopify-homepage-product-filters", label: "Shopify filters on the homepage" },
						" before adding controls.",
					],
					"Start with clean product data. If the same attribute has two spellings, shoppers can miss products even when the filter looks right. Check collection pages with filters applied, cleared, and left with zero results.",
				],
			},
			{
				heading: "Improve your product pages",
				paragraphs: [
					"Write clear titles, show useful photos, and put sizing, materials, delivery, and returns near the purchase decision. Store repeatable details such as dimensions in product metafields so each product can display the right values in a shared template.",
					"Badges can identify meaningful differences such as a material or stock status. Keep the criteria consistent. Bundles need more testing because selected items, inventory, discounts, and order lines must still make sense together. Test sold-out variants as well as the products you expect most visitors to buy.",
					"Pick two or three products with genuinely different options when testing a shared template. Use a product with missing metafield values as well. Make sure empty fields leave the layout readable and that choosing a variant updates the relevant image, price, and availability. Test the page again after adding a product through the admin.",
				],
			},
			{
				heading: "Cart and checkout customization limits",
				paragraphs: [
					"You can often adjust a cart page or drawer in the storefront theme. Check quantity changes, removing items, discounts, and the route into checkout. Shopify checkout uses a separate editor and supported apps or extensions.",
					[
						"Standard branding can be configured in the checkout editor where supported. Apps that use UI extensions on the information, shipping, and payment steps require Shopify Plus. Some changes to the thank-you or order status pages are available on Basic and higher plans. Verify an app and your plan against ",
						{ href: "https://help.shopify.com/en/manual/checkout-settings/checkout-customization", label: "Shopify’s checkout customization rules" },
						" before committing to a change.",
					],
					"If shoppers need to see delivery information earlier, consider a product-page note or cart message using the information you can confirm at that stage. Check that it agrees with the rates and delivery options shoppers actually see after entering their address. Test both a destination you serve and a destination you do not.",
				],
			},
			{
				heading: "How apps affect storefront speed",
				paragraphs: [
					[
						"Some apps add scripts, images, or requests to pages where visitors never use their features. Keep a list of app embeds and test the homepage, a collection, and a product page after each change. If a page already feels slow, use a ",
						{ href: "/services/speed-optimization", label: "storefront performance audit" },
						" to identify the source before replacing apps.",
					],
					"Removing an app can affect a visible feature or leave old theme code behind. Check dependencies before removal and compare the same pages afterward under similar conditions.",
				],
			},
			{
				heading: "What does Shopify customization cost?",
				paragraphs: [
					[
						"The quote depends on how many templates need changes, how much product data is ready, and which apps or integrations must work. See my ",
						{ href: "/shopify-store-cost", label: "Shopify store cost guide" },
						" to budget for the subscription, theme license, and app charges separately.",
					],
					[
						`My Shopify stores start at $${pricing.rates.shopifyStore.amount}, theme customization starts at $${pricing.rates.shopifyTheme.amount}, and small fixes are $${pricing.rates.hourly.amount}/hr. I confirm the scope before work starts. See the `,
						{ href: "/pricing", label: "full pricing and quote options" },
						".",
					],
					[
						"For ongoing updates or small changes after launch, I offer ",
						{ href: "/services/shopify-care-plans", label: "Shopify care plans" },
						` at $${basic.monthly}/mo for Basic, $${growth.monthly}/mo for Growth, and $${pro.monthly}/mo for Pro.`,
					],
					"When comparing estimates, ask which templates, sections, and app setups are included. Confirm who supplies copy, images, translations, and product data. If a task will require a paid app or a license, record its recurring fee separately so you can compare the total cost of keeping the change in place.",
				],
			},
			{
				heading: "Customize with care",
				paragraphs: [
					[
						"Work on a duplicate of the published theme and keep a backup of the original. Agree on what counts as done before editing and share a preview for review. You can see examples of this work in my ",
						{ href: "/shopify-developer", label: "Shopify developer portfolio" },
						".",
					],
					"Theme previews share store-wide settings and product data. Plan changes to those settings separately. Before publication, test variations, add-to-cart, quantities, shipping, and order emails. Use an appropriate test-order method to check checkout and keep the prior theme available for rollback.",
					[
						"Keep a brief record of edits and app embeds so a future update has a test list. When updating a theme, review the new draft and check whether code changes carried over. Repeat the checks for the templates that use those changes. See ",
						{ href: "https://help.shopify.com/en/manual/online-store/themes/managing-themes/updating-themes", label: "Shopify’s theme update guidance" },
						".",
					],
					[
						"If you want help scoping a change, ",
						{ href: "/contact", label: "send me your store URL" },
						" with the affected pages, the problem shoppers are running into, and the theme or apps already involved.",
					],
				],
			},
		],
	},
	{
		slug: "wordpress-website-maintenance-checklist",
		service: "wordpress-development",
		ctaService: "wordpress-care-plans",
		schemaType: "Article",
		title: "WordPress Website Maintenance Checklist for Business Owners",
		description: `Use this weekly and monthly WordPress website maintenance checklist for updates, backups, security, and speed. Care plans start at $${basic.monthly}/mo.`,
		keywords: ["WordPress website maintenance", "WordPress maintenance checklist", "how to maintain a WordPress website", "WordPress backups"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		dateModified: "2026-12-15",
		readMinutes: 0,
		intro: "WordPress website maintenance is the work that keeps a published site available, recoverable, and useful. It includes checking backups, applying updates, testing forms or checkout, and watching for security and performance changes. Start with the pages your business relies on. A practice that takes bookings, for example, should test the whole booking flow, including whether the confirmation reaches staff and the customer.",
		sections: [
			{
				heading: "WordPress maintenance checklist at a glance",
				paragraphs: [
					"Use this schedule as a starting point and adjust it to how often your site changes. Assign each task an owner and record the date, outcome, and any follow-up in one shared log.",
				],
				table: {
					headers: ["Task", "How often", "Why it matters"],
					rows: [
						["Review updates and alerts", "Weekly and on security alerts", "Catch failed updates and prioritize patches."],
						["Check backups and uptime", "Weekly", "Spot missed backups and unexpected outages."],
						["Test forms and review spam", "Weekly", "Check that genuine inquiries still get through."],
						["Test and apply routine updates", "Monthly", "Find compatibility issues on staging."],
						["Scan security and review access", "Monthly", "Investigate warnings and close old accounts."],
						["Check links, speed, and database", "Monthly", "Catch broken pages and jarring changes."],
						["Test a restore and review hosting", "Quarterly", "Confirm you can recover and have room to grow."],
						["Audit content and renewals", "Quarterly and yearly", "Keep important pages and licenses current."],
					],
				},
			},
			{
				heading: "Weekly WordPress maintenance checklist",
				paragraphs: [
					"Set aside a regular slot for quick checks. Open the public site on a phone as well as your usual browser, especially after an automatic update or a content change.",
				],
				bullets: [
					"Review pending updates and automatic update reports. Schedule routine releases and investigate failed updates. Prioritize important security fixes as soon as you learn about them.",
					"Check that the latest scheduled backup completed. Confirm it includes the database and files, and make sure you can access the stored copy from an account you control.",
					"Review uptime alerts and open the homepage and key service or product pages. Check whether any past outages lasted long enough to follow up with the host.",
					"Review spam and comments. Approve legitimate comments, clear confirmed spam, and check that spam filtering has not blocked genuine submissions.",
					"Submit a test form and confirm it reaches the right inbox or CRM. If you take bookings or orders, test the confirmation flow too.",
				],
			},
			{
				heading: "Every month",
				paragraphs: [
					[
						"Use a staging copy for routine WordPress core, theme, and plugin updates. Take a fresh backup, read compatibility notes, and test what visitors rely on before updating the live site. Repeat critical tests afterward. See ",
						{ href: "https://wordpress.org/documentation/article/updating-wordpress/", label: "the official WordPress update guide" },
						".",
					],
				],
				bullets: [
					"Run a security scan and review unfamiliar administrator logins or changes. Check what a warning refers to before deleting a file or disabling an active plugin.",
					"Check broken internal links and redirects, starting from navigation, service pages, and conversion pages. Fix links at the source and verify that each replacement reaches the intended page.",
					"Run a mobile speed check on the same important URLs and note any meaningful change. Use similar test conditions so you can compare results across months.",
					"Review the database before cleaning it. Clear confirmed spam and expired temporary data only after a backup and a staging test. Keep records the business still needs.",
					"Review user accounts and roles. Remove access for former staff or contractors, and reserve administrator permissions for people who need to change the site itself.",
				],
			},
			{
				heading: "Backups and security",
				paragraphs: [
					"Set automatic backups based on how much new work you could afford to lose. A store that takes orders every day may need more frequent database backups than a site with occasional edits. Keep a copy separate from your hosting account and test restoring it on staging.",
					"Use unique passwords and two-factor authentication where available. If you are removing a plugin, check what depends on it first, such as a form, shortcode, or scheduled task. Make the change on staging and test those pages before applying it live.",
				],
			},
			{
				heading: "Speed and SEO",
				paragraphs: [
					[
						"Check for new oversized images, extra scripts, or changes to caching before replacing tools. Compare the same pages before and after each change. Start with the ",
						{ href: "/blog/why-is-my-wordpress-site-slow", label: "WordPress speed checklist" },
						" or consider a ",
						{ href: "/services/speed-optimization", label: "performance audit" },
						" if the slowdown persists.",
					],
					"Check Google Search Console for unexpected indexing issues on pages that matter. Review page titles and descriptions after content changes and confirm redirects after removing or renaming pages.",
				],
			},
			{
				heading: "Quarterly and yearly maintenance",
				paragraphs: [
					[
						"Each quarter, ask your host which PHP version is running and check compatibility with your theme and plugins before switching. Test any change on staging. Check support dates on the ",
						{ href: "https://www.php.net/supported-versions.php", label: "official PHP release support page" },
						".",
					],
					"Review hosting storage, uptime history, backup retention, and support. Audit key pages for expired offers, old hours, missing contact details, or inaccurate service information. Before yearly renewals, confirm the domain, hosting, and paid plugin licenses are in accounts you control. Review which licenses you still need before paying for another year.",
				],
			},
			{
				heading: "What happens when maintenance is skipped?",
				paragraphs: [
					"Outdated software can leave known security vulnerabilities unpatched and make a compromise more likely. A failed update or expired domain can cause downtime. Extra scripts and large media files can gradually slow pages. Routine checks help you catch these issues earlier, and a tested backup gives you a recovery option if something breaks.",
				],
			},
			{
				heading: "DIY maintenance or a care plan?",
				paragraphs: [
					[
						"DIY works well when somebody has time to check the site, understands staging and backups, and knows what to do after a failed update. If a recurring conflict needs a code fix, a ",
						{ href: "/wordpress-developer", label: "WordPress developer who works on existing sites" },
						" can help diagnose it. Larger changes may fit a separate ",
						{ href: "/services/wordpress-development", label: "WordPress development project" },
						".",
					],
					[
						"A care plan gives recurring work an owner when the team has limited time or relies on the site for bookings, orders, or inquiries. My ",
						{ href: "/services/wordpress-care-plans", label: "WordPress care plans" },
						` are $${basic.monthly}/mo for Basic, $${growth.monthly}/mo for Growth, and $${pro.monthly}/mo for Pro. Compare the plans with other project rates on the `,
						{ href: "/pricing", label: "pricing page" },
						".",
					],
					[
						"If you are budgeting for a rebuild too, see what affects ",
						{ href: "/wordpress-website-cost", label: "the cost of a WordPress website" },
						". To discuss ongoing care, ",
						{ href: "/contact", label: "send me your site URL" },
						" and share what you already manage in-house.",
					],
				],
			},
		],
	},
	{
		slug: "domain-and-hosting-basics-for-wordpress",
		service: "wordpress-development",
		title: "Domain and Hosting Basics for WordPress Websites",
		description: "What domains and hosting do, how to avoid an expired domain, and what to check before you move a WordPress website to new hosting, explained in plain language.",
		keywords: ["domain and hosting", "WordPress hosting", "domain renewal", "move WordPress site to new host"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 4,
		intro: "Your domain name and hosting are the foundation of every website. If they are set up wrong, visitors cannot find you, or your site goes offline without warning. This guide explains the basics business owners should know before they buy or move a domain.",
		sections: [
			{
				heading: "What a domain and hosting do",
				paragraphs: [
					"A domain is your address on the internet, such as yourbusiness.com. Hosting is the server space where your website files and database live. The domain points to the hosting, and the hosting serves your pages when someone visits.",
					[
						"The two are billed separately and can be managed by different companies, so check both accounts when you make changes. Keep a record of the renewal dates and which email address controls each account. If you also want someone to handle updates and backups, budget separately for ",
						{ href: "/pricing", label: "ongoing website care" },
						".",
					],
				],
			},
			{
				heading: "Avoid losing your domain",
				paragraphs: [
					"Domains expire if they are not renewed. Keep the registration in an account you control, use a business email address for it, and turn on auto-renewal.",
					[
						"An expired domain can take your website and your business email offline at the same time. Check the expiration date of every domain you own, and make sure the contact details on the registration are current. Record who can renew the domain if the primary account holder is away. Add that reminder to your ",
						{ href: "/blog/wordpress-website-maintenance-checklist", label: "WordPress maintenance routine" },
						".",
					],
				],
			},
			{
				heading: "Choosing and moving hosting",
				paragraphs: [
					[
						"Look for hosting that offers an SSL certificate, daily backups, a staging environment and support that responds quickly. Before switching, check how you can export a backup and restore it if needed. A ",
						{ href: "/wordpress-developer", label: "WordPress developer familiar with migrations" },
						" can check whether your current theme and plugins will run on the new setup.",
					],
					[
						"When you move a WordPress site, copy the files and database together, update the site address settings, and check redirects, forms and email before you switch off the old server. For a site that takes orders or bookings, plan how changes made during the move will carry over. See what my ",
						{ href: "/services/wordpress-development", label: "WordPress migration and hosting work" },
						" can include.",
					],
				],
			},
		],
	},
	{
		slug: "how-to-test-a-website-before-launch",
		service: "wordpress-development",
		title: "How to Test a Website Before Launch: A Quality Assurance Checklist",
		description: "A practical QA checklist for testing a WordPress or Shopify website on devices, forms, checkout and SEO before you launch, with what to fix first.",
		keywords: ["website testing checklist", "website quality assurance", "test website before launch", "QA checklist for WordPress"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 4,
		intro: "Launching a website without testing it is a common reason for lost inquiries and frustrated customers. A short, consistent quality assurance (QA) process catches most problems before visitors do. The checklist below covers what to test and how.",
		sections: [
			{
				heading: "Test on real devices and browsers",
				paragraphs: [
					"Check the site on at least one Android phone, one iPhone, and a desktop browser such as Chrome and Safari. Look for text that overflows, buttons that are hard to tap, menus that do not open and images that are stretched.",
					[
						"Test both portrait and landscape on phones, and check the site at a tablet width as well. My ",
						{ href: "/services", label: "web development services" },
						" include device testing before launch.",
					],
				],
			},
			{
				heading: "Test the important actions",
				paragraphs: [
					"Walk through every journey a visitor might take. Submit the contact form, sign up for a newsletter, add a product to the cart, complete a test order and click every main navigation link.",
					[
						"Confirm that the emails the site sends arrive in your inbox and do not land in spam. If an important action still fails, ",
						{ href: "/contact", label: "send me the launch issue" },
						" with the page URL, device and steps to reproduce it.",
					],
				],
			},
			{
				heading: "Check the details that are easy to miss",
				paragraphs: [
					"Look for broken links, missing alt text on images, wrong page titles, placeholder text and leftover test content. Confirm that the site uses an SSL certificate and that old addresses redirect to the new pages.",
					[
						"Submit the sitemap to search engines and keep a written list of fixes. Check each fix off before launch, then test the live site once more after go-live. Keep the checks you plan to repeat in a ",
						{ href: "/blog/wordpress-website-maintenance-checklist", label: "post-launch maintenance checklist" },
						".",
					],
				],
			},
		],
	},
	{
		slug: "custom-shopify-theme-vs-ready-made-theme",
		service: "shopify-development",
		title: "Custom Shopify Theme vs Ready-Made Theme: How to Decide",
		description: "When a ready-made Shopify theme is enough, when a custom theme is worth it, and what to prepare first, with the EVoptix storefront as a worked example.",
		keywords: ["custom Shopify theme vs ready-made theme", "custom Shopify theme developer", "Shopify homepage product filter", "should I buy a Shopify theme"],
		date: "2026-12-07",
		dateLabel: "7 December 2026",
		readMinutes: 5,
		intro: "Most Shopify stores start with a ready-made theme, and many never need anything else. A custom theme makes sense when the way your customers choose products doesn't fit the layouts those themes offer. This guide explains how to tell the difference before you spend money on either.",
		sections: [
			{
				heading: "What a ready-made theme gives you",
				paragraphs: [
					"A ready-made theme from the Shopify Theme Store gives you tested layouts for the homepage, collections, product pages and cart. You can change colors, fonts, images and section order in the theme editor without writing code, and the theme developer handles many updates.",
					[
						"For a store with a straightforward catalog, where customers browse a collection and open a product, this is usually the fastest and most affordable start. If you are already running a store, a ",
						{ href: "/shopify-developer", label: "Shopify developer who works with existing themes" },
						" can tell you which changes your current theme can support.",
					],
				],
			},
			{
				heading: "Signs a ready-made theme is holding you back",
				paragraphs: [
					"Your customers need to compare technical details before they can choose, and the theme only shows a name, photo and price.",
					"Shoppers must answer a few questions first, such as size, compatibility or where the product will be used, but the theme sends everyone to the same collection page.",
					"You keep adding apps to change layouts, and each one adds cost, scripts and another place where things can break.",
					"Your team works around the theme rather than with it, for example by hiding sections with custom code after every update.",
				],
			},
			{
				heading: "A worked example: EVoptix",
				paragraphs: [
					"EVoptix sells home and workplace EV chargers. Choosing a charger depends on details such as where it will be installed, its power and its cable type, so a plain product grid would leave shoppers to work this out themselves.",
					"I built the EVoptix storefront from scratch, without a ready-made theme, and brought the products and product filters onto the homepage. Today the homepage asks three quick questions above the catalog and shows filters for brand, power, cable and price beside the products, so a shopper can narrow the range without leaving the first page.",
					[
						"This kind of guided browsing is where a custom theme earns its cost. If your customers need the same help choosing a product, read what my ",
						{ href: "/services/shopify-development", label: "Shopify storefront builds" },
						" can include for product discovery.",
					],
				],
			},
			{
				heading: "What to prepare before you decide",
				paragraphs: [
					"List the questions customers ask before they buy, and the product details they compare. If those fit into a standard product page, start with a ready-made theme.",
					"Collect two or three stores whose browsing you like, and note what you like about each. Count your products and collections, and list the apps and tools the store must connect to, such as tracking, reviews or a CRM.",
					[
						"With that list, a developer can tell you whether customizing an existing theme is enough or a custom theme is the better investment. If a custom build makes sense, see ",
						{ href: "/blog/how-a-custom-shopify-theme-is-built", label: "what happens from theme brief to launch" },
						".",
					],
				],
			},
		],
	},
]

// New long-form guides aimed at the service keywords in the content plan.
const newPosts: BlogPost[] = [
	{
		slug: "wordpress-redesign-vs-rebuild-vs-migration",
		service: "wordpress-development",
		title: "WordPress Redesign, Rebuild or Migration: Which Does Your Site Need?",
		description: "How to tell whether your WordPress site needs a redesign, a rebuild on a custom theme, or a migration to new hosting, with a checklist to bring to a developer.",
		keywords: ["WordPress redesign", "remote WordPress redesign developer", "custom WordPress theme developer", "WordPress migration", "redesign WordPress website"],
		date: "2026-12-07",
		dateLabel: "7 December 2026",
		readMinutes: 0,
		intro: "When a WordPress site stops working for a business, owners usually ask for a redesign. Sometimes that is right. Often the real problem is the theme underneath, or the hosting the site runs on. This guide helps you name the problem before you pay to fix it.",
		sections: [
			{
				heading: "Three different jobs that are often called a redesign",
				paragraphs: [
					"A redesign changes how the site looks and how pages are laid out, but keeps the same content and usually the same technical base. It suits a site that works well but looks dated or doesn't match the brand any more.",
					[
						"A rebuild replaces the theme, and sometimes the page builder, with a custom theme. Content is carried across, but the code that displays it is new. My ",
						{ href: "/services/wordpress-development", label: "WordPress development services" },
						" cover those changes when the site is slow, hard to edit, or held together by plugins that fight each other.",
					],
					"A migration moves the site to new hosting or a new domain without changing how it looks. It suits a site that is fine on the surface but unreliable, slow to load from the server, or stuck with a host you want to leave.",
				],
			},
			{
				heading: "Signs you need a redesign",
				paragraphs: ["A visual redesign is enough when the problems are mostly about presentation:"],
				bullets: [
					"The site looks out of date next to your competitors, but it loads quickly and is easy to edit.",
					"Your services, prices or branding have changed and the pages no longer explain what you sell.",
					"Visitors land on the site but don't find the contact or quote button.",
				],
			},
			{
				heading: "Signs you need a rebuild on a custom theme",
				paragraphs: ["A rebuild is worth considering when the trouble is underneath the design:"],
				bullets: [
					"Simple edits break the layout, or only one person knows how to change a page.",
					"Pages are slow even on good hosting, because the theme loads features you don't use.",
					"You need a feature, such as listings, bookings or a custom form flow, that your current theme and plugins can't handle cleanly.",
					"Every plugin or theme update is a risk, so updates are postponed.",
				],
			},
			{
				heading: "Signs you need a migration",
				paragraphs: [
					[
						"A migration is the right first step when the site itself is fine but its home is not. Review the ",
						{ href: "/blog/domain-and-hosting-basics-for-wordpress", label: "domain and hosting checklist" },
						" before you move. These are common signs it’s time to move.",
					],
				],
				bullets: [
					"The site goes down, or the server responds slowly, even when traffic is normal.",
					"You can't get backups, staging copies or support from your current host.",
					"You are changing domain, merging two sites, or moving away from an agency's hosting.",
				],
			},
			{
				heading: "An example from my own work",
				paragraphs: [
					[
						"On Invest Loft, a WordPress platform for buying and selling profitable websites, the work combined all three. I built custom backend features for business listings and transactions, improved performance and UX, and looked after domains, hosting and migrations. For more examples of how I scope similar work, see my ",
						{ href: "/wordpress-developer", label: "WordPress projects and process" },
						".",
					],
				],
			},
			{
				heading: "What to send a developer before any of these",
				paragraphs: [
					[
						"See ",
						{ href: "/pricing", label: "what goes into a project quote" },
						" so you know how to describe the work. The following details help a developer estimate it accurately.",
					],
				],
				bullets: [
					"Your current site address and admin access, or at least a list of the plugins and theme in use.",
					"The three things that frustrate you most about the site today.",
					"Pages, URLs or features that must not change, especially pages that already rank in search.",
					"Where the site is hosted, and who controls the domain.",
				],
			},
		],
	},
	{
		slug: "shopify-homepage-product-filters",
		service: "shopify-development",
		title: "Shopify Homepage Product Filters: When They Help and How to Plan Them",
		description: "When putting product filters on your Shopify homepage helps shoppers, which filters to choose, and how to plan them, with the EVoptix storefront as an example.",
		keywords: ["Shopify homepage product filter", "Shopify product filter developer", "Shopify homepage filters", "custom Shopify storefront", "Shopify filter by attribute"],
		date: "2026-12-07",
		dateLabel: "7 December 2026",
		readMinutes: 0,
		intro: "Most Shopify stores keep filters on collection pages. For some catalogs, moving filtering onto the homepage gets shoppers to the right product faster. This guide explains when that is worth doing and how to plan it so it stays fast and easy to maintain.",
		sections: [
			{
				heading: "When homepage filters make sense",
				paragraphs: ["Homepage filters help when shoppers arrive knowing their requirements but not the product name. Typical signs:"],
				bullets: [
					"Products differ by a few technical attributes, such as size, power, compatibility or material.",
					"Customers often ask which product suits their situation before they buy.",
					"The catalog is small to medium, so showing products straight away is practical.",
				],
			},
			{
				heading: "When they don't",
				paragraphs: [
					[
						"If shoppers mostly browse by style or mood, as in fashion or gifts, large images and curated collections usually work better than filters. If the catalog runs to thousands of products, a search-led homepage with filters on collection pages is often clearer. Before replacing the current layout, ",
						{ href: "/blog/custom-shopify-theme-vs-ready-made-theme", label: "compare a custom Shopify theme with a ready-made one" },
						".",
					],
				],
			},
			{
				heading: "Choosing the filters",
				paragraphs: [
					[
						"Start from the questions customers ask, not from every attribute in your product data. Three or four filters that match real buying decisions beat a long sidebar. Each filter should map to consistent product data, usually product options, tags or metafields. A ",
						{ href: "/shopify-developer", label: "Shopify developer who builds product finders" },
						" can check whether your current catalog already has the right data.",
					],
				],
			},
			{
				heading: "An example: the EVoptix storefront",
				paragraphs: [
					"EVoptix sells home and workplace EV chargers. I built its Shopify storefront from scratch, without a ready-made theme, and brought the products and filters onto the homepage. Today the homepage opens with a short charger finder that asks where the charger will go, its power and its cable type, and the catalog below has filters for brand, power, cable, maximum price and MID meter beside the products.",
					[
						"For a product where the wrong choice is costly, that layout lets a shopper narrow the range without leaving the first page. See how ",
						{ href: "/services/shopify-development", label: "product discovery fits into a Shopify storefront build" },
						".",
					],
				],
			},
			{
				heading: "Keep it fast and maintainable",
				paragraphs: ["Filtering on the homepage adds work to the most visited page, so plan for performance from the start:"],
				bullets: [
					"Load only the products and data the first view needs, and fetch more as the shopper filters.",
					"Make the filtered state shareable in the URL, so customers can send a result to someone else.",
					"Test on a mid-range phone, not only on a desktop.",
					"Document which product fields drive each filter, so your team keeps the data consistent.",
				],
			},
		],
	},
	{
		slug: "planning-a-laravel-dashboard",
		service: "laravel-development",
		title: "Planning a Laravel Dashboard: What to Prepare Before You Hire a Developer",
		description: "What to decide before building a Laravel admin dashboard or client portal: users and roles, data, integrations and delivery stages, so your quote is accurate.",
		keywords: ["Laravel dashboard developer", "freelance Laravel dashboard developer", "Laravel admin panel development", "custom Laravel application", "Laravel API development"],
		date: "2026-12-07",
		dateLabel: "7 December 2026",
		readMinutes: 0,
		intro: "A custom dashboard can replace spreadsheets, email threads and copy-pasting between tools. The projects that go smoothly are the ones where a few decisions were made before any code was written. Here is what to prepare.",
		sections: [
			{
				heading: "Start with the people, not the screens",
				paragraphs: ["List everyone who will use the dashboard and what each of them needs to do. Roles drive almost everything else: what each person can see, what they can change, and what they should be notified about."],
				bullets: [
					"Who signs in: staff, managers, clients, partners?",
					"What each role must be able to view, create, edit and approve.",
					"What must never be visible to a given role.",
				],
			},
			{
				heading: "Describe the data you already have",
				paragraphs: [
					"Collect examples of the spreadsheets, forms or exports you use today. They show the fields you need, how records relate to each other, and where the data is messy. Cleaning up data is often a bigger task than building the screens, so it is better to know early.",
				],
			},
			{
				heading: "List the integrations",
				paragraphs: ["Note every system the dashboard must talk to, and in which direction. Each integration is quoted and tested separately:"],
				bullets: [
					"Your website, store or CRM.",
					"Payment providers or accounting tools.",
					"Email and notifications.",
					"Any external APIs, and whether you already have access and documentation for them.",
				],
			},
			{
				heading: "Plan delivery in stages",
				paragraphs: [
					[
						"Ask for the first stage to cover the smallest useful version: sign-in, one core record type and the main list and detail screens. Using it for real will change your priorities for the next stage. In my ",
						{ href: "/services/laravel-development", label: "Laravel application development work" },
						", staged releases make delivery, testing and fixes easier to review.",
					],
					[
						"Use the ",
						{ href: "/blog/how-to-test-a-website-before-launch", label: "pre-launch testing checklist" },
						" for navigation and forms, then add sign-in and permissions tests for each dashboard role.",
					],
				],
			},
			{
				heading: "Questions to ask any Laravel developer",
				paragraphs: [
					[
						"Review ",
						{ href: "/pricing", label: "how project quotes are scoped" },
						" before comparing bids. Use these questions to check what each quote covers.",
					],
				],
				bullets: [
					"How will user roles and permissions be handled?",
					"How will the data be backed up, and who owns the code and the server?",
					"What is included in testing, and how are bugs after launch handled?",
					"How will the API be documented if other systems need to use it?",
				],
			},
		],
	},
	{
		slug: "how-to-hire-a-wordpress-developer",
		service: "wordpress-development",
		title: "How to Hire a WordPress Developer: What to Check Before You Commit",
		description: "How to hire a WordPress developer: what to ask, what to look for in past work, how to write a brief and which warning signs to watch for before you agree.",
		keywords: ["hire WordPress developer", "freelance WordPress developer", "remote WordPress developer", "WordPress developer for US businesses", "how to hire a WordPress developer"],
		date: "2026-12-09",
		dateLabel: "9 December 2026",
		readMinutes: 0,
		intro: "Hiring a WordPress developer is easier when you know what you need and what to ask. This guide covers how to describe the job, how to judge past work and which questions give you honest answers before you agree to anything.",
		sections: [
			{
				heading: "Decide what kind of WordPress work you need",
				paragraphs: [
					[
						"WordPress work falls into a few different jobs, and developers are often stronger at some than others. Compare the scope of ",
						{ href: "/services/wordpress-development", label: "WordPress websites, themes and plugins" },
						" before you write your brief.",
					],
				],
				bullets: [
					"A new website or a redesign of an existing one.",
					"A custom theme, when the site works but is hard to edit or limited in layout.",
					"A plugin, when the site looks right but cannot do something your business needs.",
					"Fixes, updates, migration to new hosting or ongoing maintenance.",
				],
			},
			{
				heading: "Look at real, live work",
				paragraphs: [
					"Ask for links to sites the developer built, not only screenshots. Open them on your phone, click through the forms and check how fast pages load. A good case study explains what the client needed, what the developer personally built and what the result was.",
					[
						"See how I describe ",
						{ href: "/wordpress-developer", label: "recent WordPress client projects" },
						", including which parts I built and which I worked on.",
					],
				],
			},
			{
				heading: "Questions that show how a developer works",
				paragraphs: [
					[
						"Ask these before you agree on a quote. If you already have a site, start by deciding whether you need a ",
						{ href: "/blog/wordpress-redesign-vs-rebuild-vs-migration", label: "WordPress redesign, rebuild or migration" },
						".",
					],
				],
				bullets: [
					"Will you build a custom theme or customize an existing one, and why?",
					"How will my team edit pages after launch without breaking the layout?",
					"Where will the site be hosted, and who owns the domain, hosting account and code?",
					"How do you test before launch, and how do you handle bugs afterwards?",
					"Which plugins will you use, and what happens if one is abandoned?",
				],
			},
			{
				heading: "Write a brief that gets accurate quotes",
				paragraphs: [
					[
						"A short brief with your current site, the goal of the new one, the pages or features you need and your deadline gives a developer enough detail to ask useful questions. See ",
						{ href: "/pricing", label: "what affects a WordPress project quote" },
						" before you send it.",
					],
				],
			},
			{
				heading: "Warning signs",
				paragraphs: ["Be careful when you see any of these:"],
				bullets: [
					"No live examples, or examples the developer cannot explain.",
					"A fixed price and timeline offered without asking a single question about your site.",
					"The developer keeps the hosting account or admin access.",
					"No plan for testing, backups or support after launch.",
				],
			},
			{
				heading: "Working with a developer in another country",
				paragraphs: [
					"Remote work is normal for websites. What matters is clear written communication, a shared place for files and feedback, and agreed milestones. I work this way with clients in the US and worldwide, with daily overlap during US business hours.",
				],
			},
		],
	},
	{
		slug: "how-a-custom-shopify-theme-is-built",
		service: "shopify-development",
		title: "How a Custom Shopify Theme Is Built: From Brief to Launch",
		description: "How a custom Shopify theme is built, from brief to launch: planning products and filters, building sections and testing, with EVoptix as an example.",
		keywords: ["custom Shopify theme development", "Shopify developer", "build a Shopify theme from scratch", "Shopify theme development process", "hire Shopify developer"],
		date: "2026-12-09",
		dateLabel: "9 December 2026",
		readMinutes: 0,
		intro: "A custom Shopify theme is planned around how your customers choose products, then built section by section. Here is how that process runs from the first brief to launch, so you know what to prepare and what to expect.",
		sections: [
			{
				heading: "Start with how customers choose",
				paragraphs: [
					[
						"Before any code is written, the useful question is what a shopper has to decide before buying. For EVoptix, chargers differ by install location, power and cable type. I used those choices to plan the storefront. See more of my ",
						{ href: "/shopify-developer", label: "Shopify theme and store work" },
						" for examples.",
					],
				],
			},
			{
				heading: "Prepare your product data",
				paragraphs: ["Filters and finders only work when product data is consistent. Before the build starts, decide where each detail will live."],
				bullets: [
					"Product options and variants for details shoppers select.",
					"Tags or metafields for details shoppers filter by.",
					"Collections that match how people browse.",
				],
			},
			{
				heading: "Build the theme in sections",
				paragraphs: [
					[
						"A Shopify theme is made of templates and sections. With ",
						{ href: "/services/shopify-development", label: "custom Shopify theme development" },
						", those sections can include a homepage product finder, comparison blocks or product-page details. Your team can rearrange them in the theme editor without code.",
					],
				],
			},
			{
				heading: "Connect apps, tracking and automation",
				paragraphs: [
					"Analytics, ad tracking, email and review tools are connected and tested during the build, because tracking set up late is often wrong. Each integration is checked on a duplicate theme before it reaches the live store.",
				],
			},
			{
				heading: "Test, then launch",
				paragraphs: [
					"Before launch, the store is checked on phones and desktops, through the full checkout, and with real products. The new theme is published only when it passes, and the previous theme stays available in case something needs to be reverted.",
				],
				bullets: ["Navigation, collections and search.", "Product pages with every variant.", "Cart, checkout and payment methods.", "Tracking events and emails."],
			},
			{
				heading: "When a custom theme is not needed",
				paragraphs: [
					[
						"If shoppers browse a collection and open a product without much comparison, a ready-made theme with careful customization is usually enough. Read how to ",
						{ href: "/blog/custom-shopify-theme-vs-ready-made-theme", label: "choose between a custom and ready-made theme" },
						".",
					],
				],
			},
		],
	},
	{
		slug: "why-is-my-wordpress-site-slow",
		service: "wordpress-development",
		title: "Why Is My WordPress Site Slow? A Practical Speed Checklist",
		description: "Why a WordPress site is slow and how to fix it: hosting, images, plugins, theme code and caching, with a checklist to find the real cause first.",
		keywords: ["why is my WordPress site slow", "WordPress speed optimization", "speed up WordPress website", "WordPress performance checklist", "WordPress developer"],
		date: "2026-12-09",
		dateLabel: "9 December 2026",
		readMinutes: 0,
		intro: "A slow WordPress site loses visitors and makes search rankings harder. The cause is usually one of a few things, and finding the real one first saves you from buying fixes that do nothing. Work through this checklist in order.",
		sections: [
			{
				heading: "Measure before you change anything",
				paragraphs: [
					"Run your key pages through a speed test and note the results for mobile, because that is where most visitors are. Look at what is slow: the first server response, large images, or scripts that block the page. The slowest part tells you where to start.",
				],
			},
			{
				heading: "Check hosting first",
				paragraphs: [
					[
						"If the server takes a long time to respond, start there. Overloaded shared hosting, an old PHP version or a server far from your visitors can slow every page. Review the ",
						{ href: "/blog/domain-and-hosting-basics-for-wordpress", label: "WordPress hosting guide" },
						" before switching plans or providers.",
					],
				],
				bullets: ["Use a currently supported PHP version.", "Choose hosting close to most of your visitors.", "Ask your host whether the plan matches your traffic."],
			},
			{
				heading: "Fix oversized images",
				paragraphs: [
					"Photos uploaded straight from a camera or design file are often several megabytes. Resize them to the size they are shown at, use modern formats such as WebP and load images below the fold lazily.",
				],
			},
			{
				heading: "Audit plugins and your theme",
				paragraphs: [
					[
						"Each plugin can add scripts, styles and database queries. Remove plugins you no longer use, replace several heavy ones with one lighter one, and check whether your theme loads features you never use. If unnecessary theme code is the main problem, ",
						{ href: "/services/wordpress-development", label: "a custom WordPress theme" },
						" may be easier to keep lean.",
					],
				],
			},
			{
				heading: "Add caching, then re-test",
				paragraphs: [
					[
						"Page caching serves a saved copy of each page instead of rebuilding it for every visitor. Add it after the steps above, then run the same tests again and compare with your first results. If the results still fall short, see ",
						{ href: "/pricing", label: "speed optimization pricing" },
						" to budget for a performance review.",
					],
				],
			},
			{
				heading: "When to ask a developer",
				paragraphs: [
					[
						"If the slowness comes from theme code, plugin conflicts or database problems, a ",
						{ href: "/wordpress-developer", label: "WordPress developer who works on performance" },
						" can trace it. Send the speed-test results, your hosting plan and a list of plugins so the first reply can be specific.",
					],
				],
			},
		],
	},
]

/** SEO and reader aids per article: category, answer-first key points and FAQs. */
const extras: Record<string, Pick<EnrichedBlogPost, "category" | "keyPoints" | "faqs" | "caseStudy">> = {
	"wordpress-vs-shopify-which-platform-to-choose": {
		category: "WordPress",
		keyPoints: [
			"Choose WordPress if your business depends on content, service pages and inquiries.",
			"Choose Shopify if selling and shipping products is the main job of the site.",
			"You can use WordPress for the main site and Shopify for the store.",
		],
		faqs: [
			{ question: "Is WordPress or Shopify cheaper?", answer: "A straightforward WordPress service site may have lower recurring costs when it needs few paid extensions. For a product store, Shopify can be simpler to budget for because hosting and commerce tools are part of the subscription. Compare the same features, support and expected payment costs for both platforms." },
			{ question: "Can I sell products on WordPress?", answer: "Yes. WooCommerce adds products, inventory, shipping and checkout to WordPress. It fits a business that wants a store alongside its content or needs more control over the way it sells. Test the payment, delivery and stock workflows you need before choosing extensions." },
			{ question: "Can I switch from WordPress to Shopify later?", answer: "Yes. Make a list of the products, customers, orders and content you need to move. Some records need a separate import workflow. Plan new templates, checkout settings and redirects alongside the data transfer, and test representative orders before switching the domain." },
			{ question: "Is WordPress or Shopify better for SEO?", answer: "WordPress gives you more control over content types and URL structures. Shopify offers SEO settings for a standard storefront. Either can support search visibility. Focus on the pages customers need, a clean internal link structure and a redirect plan if URLs change." },
			{ question: "Which platform needs less maintenance?", answer: "Shopify handles platform hosting and core updates. Your team still maintains the theme, installed apps and store settings. With self-hosted WordPress, someone also needs to own backups, WordPress and plugin updates, and recovery testing." },
			{ question: "What should I include in the total first-year cost?", answer: "Add the build, domain, hosting or Shopify subscription, paid themes and extensions, maintenance and payment fees at your expected sales volume. Include migration or content preparation if applicable. Compare renewal costs separately so the estimate reflects what you will pay after the first year." },
			{ question: "Which platform should I choose if I sell in several countries?", answer: "Start with the countries, languages, currencies and shipping rules you need. For a product-first store, check which market features and payment methods are available on the Shopify setup you are considering. For a content-led site, test how WordPress translations connect with your forms or WooCommerce pages. Run through a real purchase or inquiry in each priority market." },
		],
	},
	"shopify-store-customization-guide": {
		category: "Shopify",
		keyPoints: [
			"Use a theme edit for changes your current layout can support.",
			"Check plan limits before committing to checkout changes.",
			"Keep a backup and run test orders before publishing.",
		],
		faqs: [
			{ question: "Can a Shopify store be fully customized?", answer: "You can change much of the storefront through themes and apps. Shopify controls checkout, so the changes your store can make there depend on your plan and supported extensions." },
			{ question: "How long does Shopify customization take?", answer: "It depends on how many layouts, products, and integrations the work affects. A single section differs from a theme rebuild. I confirm time for preview, feedback, and checkout testing in the quote." },
			{ question: "Will my customizations break after a theme update?", answer: "Theme settings can carry over to a supported update. Custom code or app changes can conflict, so save a backup and test the updated draft before publishing it." },
			{ question: "Should I customize it myself or work with a developer?", answer: "Use the theme editor for supported content and layout changes. A developer can help if the work touches shared templates, product data, app dependencies, or code you need to maintain after launch." },
		],
		caseStudy: "evoptix",
	},
	"wordpress-website-maintenance-checklist": {
		category: "Website care",
		keyPoints: [
			"Check backups, uptime, spam, and important forms every week.",
			"Test routine updates on staging and prioritize urgent security patches.",
			"Review access and speed monthly, and test a backup restore quarterly.",
		],
		faqs: [
			{ question: "How often should a WordPress site be maintained?", answer: "Do quick checks weekly, set aside a monthly maintenance window, and review hosting and restores quarterly. Handle urgent security updates or a broken order flow as soon as you learn about them." },
			{ question: "How long does WordPress maintenance take?", answer: "It depends on the number of updates and the features you need to test. A quick weekly check can be short. Allow more time for staging, checkout tests, or fixing an update conflict." },
			{ question: "Can I maintain WordPress myself?", answer: "Yes, if you have access to your hosting and backups and time to test changes. Start with weekly checks and practice restoring a backup on staging before making larger changes." },
			{ question: "What is included in a WordPress care plan?", answer: "Basic covers core, theme, and plugin updates, backups, security checks, and uptime monitoring. Growth adds small content and design changes, speed checks, and a monthly report. Pro adds priority support, more time for changes, and conversion and SEO checks." },
			{ question: "Do you offer support during US business hours?", answer: "I work remotely with daily overlap during US business hours for calls and updates. We agree how to flag urgent issues before your plan starts." },
			{ question: "Can I pay by PayPal or bank transfer?", answer: "Yes. Care plans are billed monthly in USD and can be paid by PayPal or bank transfer. For separately quoted development projects, we agree on payment milestones before work starts." },
		],
	},
	"domain-and-hosting-basics-for-wordpress": {
		category: "Website care",
		keyPoints: [
			"Your domain is your address; hosting is where the site's files and database live.",
			"Keep the domain registered in your own name, with auto-renew and current contact details.",
			"Move files and database together, then check redirects, forms and email after a migration.",
		],
		faqs: [
			{ question: "What happens if my domain expires?", answer: "Your website and any email on that domain stop working, and after a grace period someone else may be able to register it. Turn on auto-renew and keep the registration contact details up to date." },
		],
	},
	"how-to-test-a-website-before-launch": {
		category: "Website care",
		keyPoints: [
			"Test on real phones and several browsers, not only on your own computer.",
			"Submit every form and complete a test purchase before launch.",
			"Check titles, links, image alt text, SSL and redirects from old pages.",
		],
		faqs: [
			{ question: "What should I test first before launching a website?", answer: "Test the actions that make you money or bring inquiries: contact forms, quote requests, checkout and payment. Then check layout on phones, page titles, broken links and redirects." },
		],
	},
	"custom-shopify-theme-vs-ready-made-theme": {
		category: "Shopify",
		keyPoints: [
			"A ready-made theme is the fastest, most affordable start for a straightforward catalog.",
			"A custom theme pays off when customers need to compare details or answer questions before choosing.",
			"List customer questions, compared details, product count and required integrations before deciding.",
		],
		faqs: [
			{ question: "How much more does a custom Shopify theme cost?", answer: "A custom theme costs more up front because layouts and features are built for your store rather than configured. The difference depends on the number of page templates and custom features, so ask for a quote based on your catalog and requirements." },
			{ question: "Can I switch from a ready-made theme to a custom theme later?", answer: "Yes. Products, collections, customers and orders stay in Shopify, so a new theme can be built and tested on a duplicate before you publish it." },
		],
		caseStudy: "evoptix",
	},
	"wordpress-redesign-vs-rebuild-vs-migration": {
		category: "WordPress",
		keyPoints: [
			"Redesign when the site works but looks dated or no longer explains what you sell.",
			"Rebuild on a custom theme when the site is slow, fragile or can't support a feature you need.",
			"Migrate when the site is fine but the hosting or domain setup is the problem.",
		],
		faqs: [
			{ question: "Will a WordPress redesign affect my search rankings?", answer: "It can, if URLs, page titles or content change without planning. Keep URLs that already rank, redirect any that must change, and check titles and headings before launch." },
			{ question: "How long does a WordPress redesign take?", answer: "It depends on the number of page templates, how ready the content is and the number of revisions. A rebuild on a custom theme takes longer than a visual redesign of the same site." },
		],
		caseStudy: "invest-loft",
	},
	"shopify-homepage-product-filters": {
		category: "Shopify",
		keyPoints: [
			"Homepage filters help when shoppers know their requirements but not the product name.",
			"Pick three or four filters that match real buying decisions, backed by clean product data.",
			"Plan for speed: load only what the first view needs and test on a mid-range phone.",
		],
		faqs: [
			{ question: "Can Shopify show product filters on the homepage?", answer: "Yes. Filters usually live on collection pages, but a custom theme section can show products and filters on the homepage, as on the EVoptix storefront." },
			{ question: "What product data do filters need?", answer: "Each filter should map to consistent data, such as product options, tags or metafields, so new products appear in the right results without manual work." },
		],
		caseStudy: "evoptix",
	},
	"how-to-hire-a-wordpress-developer": {
		category: "WordPress",
		keyPoints: [
			"Decide first whether you need a website, a theme, a plugin or ongoing fixes.",
			"Judge a developer by live work they can explain, not only by screenshots.",
			"Make sure you own the domain, hosting account and code.",
		],
		faqs: [
			{ question: "How do I find a good WordPress developer?", answer: "Look at live sites they built, read how they describe their own role in each project and ask how they test, host and support a site. A developer who answers clearly and asks about your goals is usually a better sign than a low price." },
			{ question: "Should I hire a freelancer or an agency for WordPress?", answer: "A freelancer suits focused projects where you want to work directly with the person building the site. An agency suits larger projects that need design, content and project management from several people." },
			{ question: "Can I hire a WordPress developer outside my country?", answer: "Yes. Remote work is common for websites, as long as the brief, milestones and feedback are written down and you keep ownership of the domain and hosting." },
		],
		caseStudy: "advantage",
	},
	"how-a-custom-shopify-theme-is-built": {
		category: "Shopify",
		keyPoints: [
			"A custom theme is planned around how shoppers choose, then built as sections.",
			"Consistent product data is what makes filters and finders work.",
			"Apps, tracking and checkout are tested before the new theme goes live.",
		],
		faqs: [
			{ question: "How is a custom Shopify theme different from a ready-made one?", answer: "A ready-made theme gives you pre-built layouts to customize. A custom theme is built from your content and shopper decisions, so the sections and product pages fit how your store sells." },
			{ question: "What do I need to prepare before a custom Shopify theme?", answer: "Your products with consistent options, tags or metafields, the collections you want, the apps and tracking the store uses and examples of stores whose layout you like." },
		],
		caseStudy: "evoptix",
	},
	"why-is-my-wordpress-site-slow": {
		category: "Website care",
		keyPoints: [
			"Measure mobile speed first and find the slowest part before changing anything.",
			"Hosting, oversized images and heavy plugins or themes cause most slow sites.",
			"Add caching last, then re-test to see what helped.",
		],
		faqs: [
			{ question: "What makes a WordPress site slow?", answer: "The most common causes are slow or overloaded hosting, large unoptimized images, too many or heavy plugins, a bloated theme and missing caching." },
			{ question: "Will a caching plugin fix a slow WordPress site?", answer: "Caching helps, but it cannot fix a slow server, oversized images or heavy theme code. Fix those first, then add caching." },
		],
	},
	"planning-a-laravel-dashboard": {
		category: "Laravel",
		keyPoints: [
			"Define users and roles first: they decide what each screen shows and allows.",
			"Share real examples of your data and list every integration before asking for a quote.",
			"Deliver in stages, starting with the smallest version your team can use.",
		],
		faqs: [
			{ question: "Why use Laravel for a business dashboard?", answer: "Laravel is a mature PHP framework with built-in tools for authentication, permissions, databases, queues and APIs, so a custom dashboard can be built around your exact workflow and data." },
			{ question: "What do I need to prepare before hiring a Laravel developer?", answer: "A list of users and roles, examples of the data you work with today, the systems the dashboard must connect to, and which features matter for the first release." },
		],
		caseStudy: "scout-court",
	},
}

export function getReadingStats(post: Pick<EnrichedBlogPost, "intro" | "sections" | "keyPoints" | "faqs">) {
	const sections = post.sections.flatMap(({ heading, paragraphs, bullets, table }) => [
		heading,
		...paragraphs.map((paragraph) =>
			typeof paragraph === "string" ? paragraph : paragraph.map((part) => typeof part === "string" ? part : part.label).join("")
		),
		...(bullets ?? []),
		...(table ? [...table.headers, ...table.rows.flat()] : []),
	])
	const wordCount = [post.intro, ...sections, ...post.keyPoints, ...post.faqs.flatMap(({ question, answer }) => [question, answer])].join(" ").trim().split(/\s+/).length
	return { wordCount, readMinutes: Math.max(2, Math.round(wordCount / 220)) }
}

export const blogPosts: EnrichedBlogPost[] = [...rawPosts, ...newPosts].map((post) => {
	const article = { ...post, ...extras[post.slug], dateModified: post.dateModified ?? "2026-12-12" }
	return { ...article, ...getReadingStats(article) }
})

/** Search-result titles (60 characters or fewer), kept apart from the longer on-page headings. */
export const blogSeoTitles: Record<string, string> = {
	"wordpress-vs-shopify-which-platform-to-choose": "WordPress vs Shopify: Which Should Your Business Use?",
	"shopify-store-customization-guide": "Shopify Store Customization: A Practical Guide",
	"wordpress-website-maintenance-checklist": "WordPress Website Maintenance Checklist | Zeshan Saleem",
	"domain-and-hosting-basics-for-wordpress": "Domain and Hosting Basics for WordPress Sites",
	"how-to-test-a-website-before-launch": "How to Test a Website Before Launch: QA Checklist",
	"custom-shopify-theme-vs-ready-made-theme": "Custom vs Ready-Made Shopify Theme: How to Decide",
	"wordpress-redesign-vs-rebuild-vs-migration": "WordPress Redesign, Rebuild or Migration: Which One?",
	"shopify-homepage-product-filters": "Shopify Homepage Product Filters: How to Plan Them",
	"planning-a-laravel-dashboard": "Planning a Laravel Dashboard: What to Prepare First",
	"how-to-hire-a-wordpress-developer": "How to Hire a WordPress Developer: What to Check",
	"how-a-custom-shopify-theme-is-built": "How a Custom Shopify Theme Is Built: Brief to Launch",
	"why-is-my-wordpress-site-slow": "Why Is My WordPress Site Slow? A Speed Checklist"
}

export const blogCategories: BlogCategory[] = ["Shopify", "WordPress", "Laravel", "Website care"]

/** Turns a heading into an anchor id for the table of contents */
export const headingId = (heading: string) =>
	heading
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-|-$/g, "")

/**
 * Featured images: real screenshots of sites from my own client work (built by scripts/build-blog-images.mjs),
 * except where no genuine image exists yet (typographic cover, flagged in the handoff).
 */
export const blogImages: Record<string, { src: string; alt: string; caption: string }> = {
	"wordpress-vs-shopify-which-platform-to-choose": {
		src: "/images/blog/wordpress-vs-shopify-which-platform-to-choose.webp",
		alt: "Two client homepages side by side: a WordPress site for a landscaping company and a Shopify store for a clothing brand",
		caption: "A WordPress site (titanlandscapeimprovement.com) and a Shopify store (theworldofhsy.com) from my client work.",
	},
	"shopify-store-customization-guide": {
		src: "/images/blog/shopify-store-customization-guide.webp",
		alt: "Homepage of the HSY Shopify store with its collection navigation and a full-width campaign image",
		caption: "theworldofhsy.com, a Shopify store from my client work.",
	},
	"wordpress-website-maintenance-checklist": {
		src: "/images/blog/wordpress-website-maintenance-checklist.webp",
		alt: "Homepage of the Windsor Handy WordPress site with its navigation, headline and contact buttons",
		caption: "windsorhandy.com, a WordPress site from my client work.",
	},
	"domain-and-hosting-basics-for-wordpress": {
		src: "/images/blog/domain-and-hosting-basics-for-wordpress.webp",
		alt: "Homepage of autofocuss.com",
		caption: "autofocuss.com. The agency's .in and .co.uk domains now redirect here: one site, several domains.",
	},
	"how-to-test-a-website-before-launch": {
		src: "/images/blog/how-to-test-a-website-before-launch.webp",
		alt: "The Electric Miles homepage shown at desktop width beside the same page on a phone",
		caption: "The Electric Miles website at desktop width and on a phone.",
	},
	"custom-shopify-theme-vs-ready-made-theme": {
		src: "/images/blog/custom-shopify-theme-vs-ready-made-theme.webp",
		alt: "EVoptix homepage with the charger finder and product filters above the first row of chargers",
		caption: "The EVoptix storefront, built on a custom Shopify theme.",
	},
	"wordpress-redesign-vs-rebuild-vs-migration": {
		src: "/images/blog/wordpress-redesign-vs-rebuild-vs-migration.webp",
		alt: "Homepage of the Clear Ear Services WordPress site with a booking button over a full-width photo",
		caption: "clearearservices.co.uk, a WordPress site from my client work.",
	},
	"shopify-homepage-product-filters": {
		src: "/images/blog/shopify-homepage-product-filters.webp",
		alt: "EVoptix homepage: charger category buttons and a filter sidebar beside the product grid",
		caption: "Homepage filters on the EVoptix storefront.",
	},
	"how-to-hire-a-wordpress-developer": {
		src: "/images/blog/wordpress-redesign-vs-rebuild-vs-migration.webp",
		alt: "Homepage of the Clear Ear Services WordPress site with a booking button over a full-width photo",
		caption: "clearearservices.co.uk, a WordPress site from my client work.",
	},
	"how-a-custom-shopify-theme-is-built": {
		src: "/images/blog/custom-shopify-theme-vs-ready-made-theme.webp",
		alt: "EVoptix homepage with the charger finder and product filters above the first row of chargers",
		caption: "The EVoptix storefront, built on a custom Shopify theme.",
	},
	"why-is-my-wordpress-site-slow": {
		src: "/images/blog/wordpress-website-maintenance-checklist.webp",
		alt: "Homepage of the Windsor Handy WordPress site with its navigation, headline and contact buttons",
		caption: "windsorhandy.com, a WordPress site from my client work.",
	},
	"planning-a-laravel-dashboard": {
		src: "/images/blog/planning-a-laravel-dashboard.webp",
		alt: "Title card: Planning a Laravel dashboard",
		caption: "",
	},
};
