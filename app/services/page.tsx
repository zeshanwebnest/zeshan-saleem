import Link from "next/link";
import { Breadcrumbs, CtaBand, ServiceRows } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Website Development Services – Zeshan Saleem",
	description:
		"WordPress development and redesign, custom Shopify storefronts, and Laravel applications and APIs. Compare the platforms by what your business needs.",
	path: "/services",
});

const choices = [
	{
		need: "You publish content, services and lead forms, and want full control of hosting and code",
		answer: "WordPress",
		href: "/services/wordpress-development",
	},
	{
		need: "You sell products online and want checkout, payments and hosting handled by the platform",
		answer: "Shopify",
		href: "/services/shopify-development",
	},
	{
		need: "You need a dashboard, portal or API with your own data and user roles",
		answer: "Laravel",
		href: "/services/laravel-development",
	},
];

export default function ServicesPage() {
	return (
		<>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
					<h1>Website development services</h1>
					<p className="lead">
						I build on three platforms. Choose by what your business needs to do, not by the tool. If you are unsure, describe the project and I'll suggest
						one.
					</p>
				</div>
			</header>

			<section className="section-tight" aria-labelledby="services-list-heading">
				<div className="container">
					<h2 id="services-list-heading" className="visually-hidden">
						Services
					</h2>
					<ServiceRows />
				</div>
			</section>

			<section className="section" aria-labelledby="choose-heading">
				<div className="container">
					<h2 id="choose-heading">Which platform fits your project?</h2>
					<div className="card-grid card-grid-3" style={{ marginTop: 32 }}>
						{choices.map((choice) => (
							<div key={choice.answer} className="card">
								<p className="muted">{choice.need}</p>
								<h3 className="mb-0">
									<Link href={choice.href} className="arrow" style={{ textDecoration: "none" }}>
										{choice.answer}
									</Link>
								</h3>
							</div>
						))}
					</div>
					<p className="section-foot muted">
						Many businesses use more than one. Read{" "}
						<Link href="/blog/wordpress-vs-shopify-which-platform-to-choose">WordPress vs Shopify: which platform should your business choose?</Link>
					</p>
				</div>
			</section>

			<section className="section-tight">
				<div className="container">
					<CtaBand
						title="Not sure which service you need?"
						text="Send a short brief and your current website, if you have one. I'll reply with the platform I'd recommend and why."
						label="Discuss my project"
						location="services-overview"
					/>
				</div>
			</section>
		</>
	);
}
