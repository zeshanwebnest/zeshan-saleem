import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, ServiceDirectory } from "@/components/blocks";
import { services } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Web Development Services: WordPress, Shopify, Laravel",
	description:
		"Custom websites, WordPress sites, themes and plugins, Shopify storefronts and Laravel web apps by Zeshan Saleem. Find out which service your project needs.",
	path: "/services",
});

const choices = [
	{ need: "Your business needs a site that explains what you do and brings in inquiries.", answer: "Custom website development", href: "/services/custom-website-development" },
	{ need: "You already run WordPress and need a better site, a custom theme or a new feature.", answer: "WordPress websites, themes and plugins", href: "/services/wordpress-development" },
	{ need: "You sell products and shoppers need a better way to find the right one.", answer: "Shopify storefront development", href: "/services/shopify-development" },
	{ need: "People need to sign in and do work: manage records, approve steps, use an API.", answer: "Web application development", href: "/services/laravel-development" },
];

export default function ServicesPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					name: "Web development services",
					url: absoluteUrl("/services"),
					mainEntity: {
						"@type": "ItemList",
						itemListElement: services.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(`/services/${item.slug}`) })),
					},
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
					<h1>Services</h1>
					<p className="lead">I am a web developer in Lahore, Pakistan, working with clients worldwide. These are the services clients hire me for: custom websites, WordPress websites, themes and plugins, Shopify storefronts and Laravel web applications. Each links to a page that answers the main buying question and shows related work.</p>
				</div>
			</header>

			<section className="section" aria-labelledby="directory-heading" style={{ paddingTop: 0, borderTop: 0 }}>
				<div className="container">
					<h2 id="directory-heading" className="visually-hidden">
						All services
					</h2>
					<ServiceDirectory />
				</div>
			</section>

			<section className="section" aria-labelledby="choose-heading">
				<div className="container">
				<div className="chapter">
					<h2 id="choose-heading">Which one do you need?</h2>
					<div className="chapter-body">
						<ul className="divided-list">
							{choices.map((choice) => (
								<li key={choice.answer}>
									{choice.need}{" "}
									<Link href={choice.href} className="text-link arrow">
										{choice.answer}
									</Link>
								</li>
							))}
						</ul>
						<p>
							Not sure? Describe the problem in the <Link href="/contact">project form</Link> and I'll suggest the right approach.
						</p>
					</div>
				</div>
				</div>
			</section>

			<section className="section" aria-labelledby="how-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="how-heading">How I work with clients</h2>
						<div className="chapter-body">
							<p>
								Every project starts with a short brief and ends with a tested launch. I work remotely with businesses and agencies, including a law firm in Stockholm and a marketing agency
								in the UK, so time zones and written briefs are part of the normal routine.
							</p>
							<ul className="divided-list">
								<li><strong>You describe the goal.</strong> A few sentences and your current website are enough to begin.</li>
								<li><strong>I suggest the approach.</strong> I recommend the platform and scope, and say plainly when a simpler option fits better.</li>
								<li><strong>I build in stages.</strong> You review working pages and features instead of waiting for one big delivery.</li>
								<li><strong>I test and launch.</strong> Devices, forms, integrations and SEO basics are checked before the site goes live.</li>
							</ul>
							<p>
								See <Link href="/case-studies">case studies</Link> of finished work, read the <Link href="/blog">guides</Link> for website owners, or check <Link href="/pricing">how quotes work</Link>.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand title="What are you looking to build?" text="Send a short brief and your current website, if you have one." label="Discuss a project" location="services-overview" />
				</div>
			</section>
		</>
	);
}
