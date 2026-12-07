import Link from "next/link";
import { Breadcrumbs, CtaBand, ServiceDirectory } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Website, WordPress, Shopify & Web App Services – Zeshan Saleem",
	description:
		"Custom websites, WordPress sites, themes and plugins, Shopify storefronts and Laravel web applications by Zeshan Saleem. How to tell which one your project needs.",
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
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
					<h1>Services</h1>
					<p className="lead">Six things clients hire me for. Each links to a page that answers the main buying question and shows related work.</p>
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
				<div className="container chapter" style={{ padding: 0, borderTop: 0 }}>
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
			</section>

			<section className="section">
				<div className="container">
					<CtaBand title="What are you looking to build?" text="Send a short brief and your current website, if you have one." label="Discuss a project" location="services-overview" />
				</div>
			</section>
		</>
	);
}
