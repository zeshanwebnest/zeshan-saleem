// Articles for the blog. Each one covers a skill or task from Zeshan Saleem's work as a WordPress and Shopify developer.

export interface BlogSection {
	heading: string
	paragraphs: string[]
}

export interface BlogPost {
	slug: string
	icon: string
	title: string
	description: string
	keywords: string[]
	date: string
	dateLabel: string
	readMinutes: number
	intro: string
	sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
	{
		slug: "wordpress-vs-shopify-which-platform-to-choose",
		icon: "ri-contrast-2-line",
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
		icon: "ri-shopping-bag-line",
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
		icon: "ri-tools-line",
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
		icon: "ri-server-line",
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
		icon: "ri-test-tube-line",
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
]
