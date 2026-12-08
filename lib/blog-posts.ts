// Articles for the blog. Each one covers a skill or task from Zeshan Saleem's work, and links to the related service page.

import type { ServiceSlug } from "./content"

export interface BlogSection {
	heading: string
	paragraphs: string[]
	/** Optional bullet list shown after the paragraphs */
	bullets?: string[]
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
	readMinutes: number
	intro: string
	sections: BlogSection[]
	/** Service page the article links to and whose inquiry button it shows */
	service?: ServiceSlug
}

export interface EnrichedBlogPost extends BlogPost {
	category: BlogCategory
	/** Short answer-first summary shown above the article (good for readers and search snippets) */
	keyPoints: string[]
	faqs: BlogFaq[]
	/** Case study the article refers to, if any */
	caseStudy?: string
}

const rawPosts: BlogPost[] = [
	{
		slug: "wordpress-vs-shopify-which-platform-to-choose",
		service: "wordpress-development",
		title: "WordPress vs Shopify: Which Platform Should Your Business Choose?",
		description: "Compare WordPress and Shopify on cost, control, ecommerce features and maintenance, and find out which platform suits your business.",
		keywords: ["WordPress vs Shopify", "best platform for small business website", "WordPress or Shopify", "ecommerce platform comparison"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 5,
		intro: "Choosing between WordPress and Shopify is one of the first decisions a business makes when it goes online. Both platforms are mature and widely used, but they solve different problems. This guide explains where each one fits, so you can choose the platform that matches your products, budget and plans for growth.",
		sections: [
			{
				heading: "When WordPress makes sense",
				paragraphs: [
					"WordPress is a content management system. It suits businesses that publish a lot of information, such as service pages, blog articles, case studies and lead forms. With plugins and a custom theme, a WordPress site can also add bookings, memberships or a simple online shop.",
					"WordPress is open source, so the main costs are hosting, premium plugins and the developer you hire. You control the hosting and the code, which gives flexibility, but someone needs to keep plugins, themes and the server up to date.",
				],
			},
			{
				heading: "When Shopify makes sense",
				paragraphs: [
					"Shopify is built for selling. Product pages, carts, checkout, payments, shipping rules and inventory are handled by the platform, so you spend less time on the technical side of ecommerce. Shopify also manages hosting and security for you.",
					"The trade-offs are a monthly subscription and apps that add cost as your needs grow. Changing deeper store behaviour usually means working with the theme code, so plan for that if your store needs unusual features.",
				],
			},
			{
				heading: "How to make the decision",
				paragraphs: [
					"Ask three questions. Do you mainly sell products online? Do you need many content and SEO pages? How much technical maintenance can you handle? If you sell products and want a simple setup, Shopify is usually the faster start. If your business depends on content, services and enquiries, WordPress is often the better base.",
					"Many businesses use both. WordPress runs the main website and blog, and a Shopify store handles products and checkout. The two can be linked so customers move between them without noticing.",
				],
			},
		],
	},
	{
		slug: "shopify-store-customization-guide",
		service: "shopify-development",
		title: "A Practical Guide to Shopify Store Customization",
		description: "Learn which Shopify customizations matter most for small and medium stores, from brand styling and product pages to safe code changes.",
		keywords: ["Shopify customization", "Shopify store customization", "customize Shopify theme", "Shopify product page optimization"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 4,
		intro: "A Shopify store does not need to look like every other store. With the theme editor and a few careful code changes, you can make your brand stand out, improve product pages and make checkout easier to use. This guide covers the customizations that matter most for small and medium businesses.",
		sections: [
			{
				heading: "Start with the theme and your brand",
				paragraphs: [
					"Choose a theme that fits your product type, then adjust colours, fonts and spacing in the theme editor so they match your brand. Keep the number of fonts and colours small, because a consistent look builds trust.",
					"Upload logos at the right size and check the header on a phone before changing anything else. Most shoppers browse on mobile, so the mobile layout should be right first.",
				],
			},
			{
				heading: "Improve your product pages",
				paragraphs: [
					"Product pages do most of the selling. Write clear titles, show photos from several angles, and list the details customers ask about first, such as size, materials, delivery time and returns.",
					"Add reviews where you have them, and a short comparison if your range has similar products. Test each product page on a phone, because small layout problems are easy to miss on a desktop screen.",
				],
			},
			{
				heading: "Customize with care",
				paragraphs: [
					"When the theme editor is not enough, custom sections and Liquid code can add features such as size guides, product bundles or trust badges. Make changes in a duplicate of your live theme, and keep a backup of the original files.",
					"Test every product, cart and checkout flow after each change. Avoid installing many apps for small jobs, because every app adds scripts that can slow the store down.",
				],
			},
		],
	},
	{
		slug: "wordpress-website-maintenance-checklist",
		service: "wordpress-development",
		title: "WordPress Website Maintenance Checklist for Business Owners",
		description: "A monthly and quarterly WordPress maintenance checklist covering updates, backups, security, speed and SEO to keep your website fast and safe.",
		keywords: ["WordPress maintenance", "WordPress maintenance checklist", "WordPress website security", "WordPress backup"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 4,
		intro: "A WordPress website that is not maintained slowly becomes slower, less secure and harder to edit. A regular routine prevents most common problems. Use this checklist as a starting point for monthly and quarterly maintenance.",
		sections: [
			{
				heading: "Every month",
				paragraphs: [
					"Update WordPress core, themes and plugins. For a site that earns money, test updates on a staging copy first. After updates, check your forms, contact page and checkout if you sell online.",
					"Review the installed plugins and remove any you no longer use. Unused plugins still carry security risks and can slow the site.",
				],
			},
			{
				heading: "Backups and security",
				paragraphs: [
					"Keep automatic backups, daily or weekly depending on how often the site changes, stored away from your hosting account. Test a restore at least once every quarter, because a backup you have never restored is not proven to work.",
					"Use strong, unique passwords and two-factor login where possible. Limit administrator accounts to people who need them, and review failed login attempts and malware scan results.",
				],
			},
			{
				heading: "Speed and SEO",
				paragraphs: [
					"Compress images, check page speed on mobile, and remove scripts that do not serve a purpose. Large unused scripts are one of the most common causes of slow WordPress sites.",
					"Check Google Search Console for broken pages and missing titles. Keep the page title, meta description and main heading unique for each important page.",
				],
			},
		],
	},
	{
		slug: "domain-and-hosting-basics-for-wordpress",
		service: "wordpress-development",
		title: "Domain and Hosting Basics for WordPress Websites",
		description: "What domains and hosting do, how to avoid expired domains, and what to check when you move a WordPress site to new hosting.",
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
					"The two are billed separately and can be managed by different companies, so check both accounts when you make changes.",
				],
			},
			{
				heading: "Avoid losing your domain",
				paragraphs: [
					"Domains expire if they are not renewed. Keep the registration in an account you control, use a business email address for it, and turn on auto-renewal.",
					"An expired domain can take your website and your business email offline at the same time. Check the expiry date of every domain you own, and make sure the contact details on the registration are current, because important notices go there.",
				],
			},
			{
				heading: "Choosing and moving hosting",
				paragraphs: [
					"Look for hosting that offers an SSL certificate, daily backups, a staging environment and support that responds quickly. Those features save time when something goes wrong.",
					"When you move a WordPress site, copy the files and database together, update the site address settings, and check redirects, forms and email before you switch off the old server.",
				],
			},
		],
	},
	{
		slug: "how-to-test-a-website-before-launch",
		service: "wordpress-development",
		title: "How to Test a Website Before Launch: A Quality Assurance Checklist",
		description: "A practical quality assurance checklist for testing a WordPress or Shopify website on devices, forms, checkout and SEO before you launch.",
		keywords: ["website testing checklist", "website quality assurance", "test website before launch", "QA checklist for WordPress"],
		date: "2026-10-06",
		dateLabel: "6 October 2026",
		readMinutes: 4,
		intro: "Launching a website without testing it is a common reason for lost enquiries and frustrated customers. A short, consistent quality assurance (QA) process catches most problems before visitors do. The checklist below covers what to test and how.",
		sections: [
			{
				heading: "Test on real devices and browsers",
				paragraphs: [
					"Check the site on at least one Android phone, one iPhone, and a desktop browser such as Chrome and Safari. Look for text that overflows, buttons that are hard to tap, menus that do not open and images that are stretched.",
					"Test both portrait and landscape on phones, and check the site at a tablet width as well.",
				],
			},
			{
				heading: "Test the important actions",
				paragraphs: [
					"Walk through every journey a visitor might take. Submit the contact form, sign up for a newsletter, add a product to the cart, complete a test order and click every main navigation link.",
					"Confirm that the emails the site sends arrive in your inbox and do not land in spam.",
				],
			},
			{
				heading: "Check the details that are easy to miss",
				paragraphs: [
					"Look for broken links, missing alt text on images, wrong page titles, placeholder text and leftover test content. Confirm that the site uses an SSL certificate and that old addresses redirect to the new pages.",
					"Submit the sitemap to search engines and keep a written list of fixes. Check each fix off before launch, then test the live site once more after go-live.",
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
					"A ready-made theme from the Shopify Theme Store gives you tested layouts for the homepage, collections, product pages and cart. You can change colours, fonts, images and section order in the theme editor without writing code, and the theme developer handles many updates.",
					"For a store with a straightforward catalogue, where customers browse a collection and open a product, this is usually the fastest and most affordable start. Spend the budget on product photos and clear product descriptions instead.",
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
					"I built the EVoptix storefront from scratch, without a ready-made theme, and brought the products and product filters onto the homepage. Today the homepage asks three quick questions above the catalogue and shows filters for brand, power, cable and price beside the products, so a shopper can narrow the range without leaving the first page.",
					"This kind of guided browsing is where a custom theme earns its cost. For a handful of similar products, a ready-made theme with good photography would usually do the job.",
				],
			},
			{
				heading: "What to prepare before you decide",
				paragraphs: [
					"List the questions customers ask before they buy, and the product details they compare. If those fit into a standard product page, start with a ready-made theme.",
					"Collect two or three stores whose browsing you like, and note what you like about each. Count your products and collections, and list the apps and tools the store must connect to, such as tracking, reviews or a CRM.",
					"With that list, a developer can tell you whether customising an existing theme is enough or a custom theme is the better investment.",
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
		keywords: ["WordPress redesign", "WordPress redesign developer Lahore", "custom WordPress theme developer Pakistan", "WordPress migration", "redesign WordPress website"],
		date: "2026-12-07",
		dateLabel: "7 December 2026",
		readMinutes: 0,
		intro: "When a WordPress site stops working for a business, owners usually ask for a redesign. Sometimes that is right. Often the real problem is the theme underneath, or the hosting the site runs on. This guide helps you name the problem before you pay to fix it.",
		sections: [
			{
				heading: "Three different jobs that are often called a redesign",
				paragraphs: [
					"A redesign changes how the site looks and how pages are laid out, but keeps the same content and usually the same technical base. It suits a site that works well but looks dated or doesn't match the brand any more.",
					"A rebuild replaces the theme, and sometimes the page builder, with a custom theme. Content is carried across, but the code that displays it is new. It suits a site that is slow, hard to edit, or held together by plugins that fight each other.",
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
				paragraphs: ["A migration is the right first step when the site itself is fine but its home is not:"],
				bullets: [
					"The site goes down, or the server responds slowly, even when traffic is normal.",
					"You can't get backups, staging copies or support from your current host.",
					"You are changing domain, merging two sites, or moving away from an agency's hosting.",
				],
			},
			{
				heading: "An example from my own work",
				paragraphs: [
					"On Invest Loft, a WordPress platform for buying and selling profitable websites, the work combined all three. I built custom backend features for business listings and transactions, improved performance and UX, and looked after domains, hosting and migrations. Treating them as separate jobs made each one easier to plan and test.",
				],
			},
			{
				heading: "What to send a developer before any of these",
				paragraphs: ["You will get a faster and more accurate quote if you prepare:"],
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
		intro: "Most Shopify stores keep filters on collection pages. For some catalogues, moving filtering onto the homepage gets shoppers to the right product faster. This guide explains when that is worth doing and how to plan it so it stays fast and easy to maintain.",
		sections: [
			{
				heading: "When homepage filters make sense",
				paragraphs: ["Homepage filters help when shoppers arrive knowing their requirements but not the product name. Typical signs:"],
				bullets: [
					"Products differ by a few technical attributes, such as size, power, compatibility or material.",
					"Customers often ask which product suits their situation before they buy.",
					"The catalogue is small to medium, so showing products straight away is practical.",
				],
			},
			{
				heading: "When they don't",
				paragraphs: [
					"If shoppers mostly browse by style or mood, as in fashion or gifts, large images and curated collections usually work better than filters. If the catalogue runs to thousands of products, a search-led homepage with filters on collection pages is often clearer.",
				],
			},
			{
				heading: "Choosing the filters",
				paragraphs: [
					"Start from the questions customers ask, not from every attribute in your product data. Three or four filters that match real buying decisions beat a long sidebar. Each filter should map to clean, consistent product data, usually product options, tags or metafields, so new products appear in the right results without manual work.",
				],
			},
			{
				heading: "An example: the EVoptix storefront",
				paragraphs: [
					"EVoptix sells home and workplace EV chargers. I built its Shopify storefront from scratch, without a ready-made theme, and brought the products and filters onto the homepage. Today the homepage opens with a short charger finder that asks where the charger will go, its power and its cable type, and the catalogue below has filters for brand, power, cable, maximum price and MID meter beside the products.",
					"For a product where the wrong choice is costly, that layout lets a shopper narrow the range without leaving the first page.",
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
		keywords: ["Laravel dashboard developer", "freelance Laravel dashboard developer Pakistan", "Laravel admin panel development", "custom Laravel application", "Laravel API development"],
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
					"Ask for the first stage to cover the smallest useful version: sign-in, one core record type and the main list and detail screens. Using it for real will change your priorities for the next stage. In my Laravel work, projects are carried through delivery, testing and fixes, and staged releases make each of those steps easier to check.",
				],
			},
			{
				heading: "Questions to ask any Laravel developer",
				paragraphs: ["Before you agree on a quote, ask:"],
				bullets: [
					"How will user roles and permissions be handled?",
					"How will the data be backed up, and who owns the code and the server?",
					"What is included in testing, and how are bugs after launch handled?",
					"How will the API be documented if other systems need to use it?",
				],
			},
		],
	},
]

/** SEO and reader aids per article: category, answer-first key points and FAQs. */
const extras: Record<string, Omit<EnrichedBlogPost, keyof BlogPost>> = {
	"wordpress-vs-shopify-which-platform-to-choose": {
		category: "WordPress",
		keyPoints: [
			"Choose Shopify if selling products online is the main job of the site.",
			"Choose WordPress if your business depends on content, service pages and enquiries.",
			"Many businesses use both: WordPress for the main site, Shopify for the shop.",
		],
		faqs: [
			{ question: "Is WordPress or Shopify cheaper?", answer: "WordPress software is free, but you pay for hosting, premium plugins and maintenance. Shopify charges a monthly subscription that includes hosting and security, plus the cost of any apps. The cheaper option depends on how much of the technical work you want handled for you." },
			{ question: "Can I sell products on WordPress?", answer: "Yes. WooCommerce adds a full online shop to WordPress. It suits businesses that want content and a shop on one site and are happy to manage hosting and updates." },
		],
	},
	"shopify-store-customization-guide": {
		category: "Shopify",
		keyPoints: [
			"Start with your theme settings and brand before writing any code.",
			"Product pages do most of the selling: invest in titles, photos and key details.",
			"Make deeper code changes on a duplicate theme and test them before publishing.",
		],
		faqs: [
			{ question: "Can I customize a Shopify theme without code?", answer: "Yes. The theme editor lets you change colours, fonts, images and section order without code. Custom layouts and features beyond the theme's sections usually need changes to the theme files." },
		],
		caseStudy: "evoptix",
	},
	"wordpress-website-maintenance-checklist": {
		category: "Website care",
		keyPoints: [
			"Update WordPress, themes and plugins monthly, testing important sites on staging first.",
			"Keep automatic off-site backups and check that you can restore them.",
			"Review speed and Search Console regularly so problems don't build up.",
		],
		faqs: [
			{ question: "How often should a WordPress site be updated?", answer: "Check for updates at least monthly, and apply security updates as soon as they are released. Business-critical sites should be tested on a staging copy first." },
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
			{ question: "What should I test first before launching a website?", answer: "Test the actions that make you money or bring enquiries: contact forms, quote requests, checkout and payment. Then check layout on phones, page titles, broken links and redirects." },
		],
	},
	"custom-shopify-theme-vs-ready-made-theme": {
		category: "Shopify",
		keyPoints: [
			"A ready-made theme is the fastest, most affordable start for a straightforward catalogue.",
			"A custom theme pays off when customers need to compare details or answer questions before choosing.",
			"List customer questions, compared details, product count and required integrations before deciding.",
		],
		faqs: [
			{ question: "How much more does a custom Shopify theme cost?", answer: "A custom theme costs more up front because layouts and features are built for your store rather than configured. The difference depends on the number of page templates and custom features, so ask for a quote based on your catalogue and requirements." },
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

const wordCount = (post: BlogPost) =>
	[post.intro, ...post.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.bullets ?? [])])].join(" ").split(/\s+/).length

export const blogPosts: EnrichedBlogPost[] = [...rawPosts, ...newPosts].map((post) => ({
	...post,
	// Reading time from the actual text, at about 220 words per minute
	readMinutes: Math.max(2, Math.round(wordCount(post) / 220)),
	...extras[post.slug],
}))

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
	"planning-a-laravel-dashboard": {
		src: "/images/blog/planning-a-laravel-dashboard.webp",
		alt: "Title card: Planning a Laravel dashboard",
		caption: "",
	},
};
