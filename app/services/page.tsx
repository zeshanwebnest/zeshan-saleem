import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, ServiceDirectory } from "@/components/blocks";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import { serviceGroups } from "@/lib/service-navigation";

export const metadata = pageMetadata({
	title: "Web Development Services: WordPress, Shopify, Laravel",
	description:
		"Explore freelance web development for US businesses and clients worldwide, including custom WordPress websites, Shopify storefronts, and Laravel web apps.",
	path: "/services",
});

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
						itemListElement: serviceGroups.flatMap(({ entries }) => entries).map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(item.href) })),
					},
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Services", href: "/services" }]} />
					<h1>Web development services</h1>
					<p className="lead">I build custom websites, WordPress themes and plugins, Shopify storefronts, and Laravel applications for US businesses and clients worldwide.</p>
				</div>
			</header>

			{serviceGroups.map(({ id, name, entries }, index) => (
				<section key={id} className="section" aria-labelledby={`${id}-heading`} style={index === 0 ? { paddingTop: 0, borderTop: 0 } : undefined}>
					<div className="container">
						<div className="section-head">
							<h2 id={`${id}-heading`}>{name}</h2>
						</div>
						<ServiceDirectory entries={entries} />
					</div>
				</section>
			))}

			<section className="section" aria-labelledby="how-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="how-heading">How I work with clients</h2>
						<div className="chapter-body">
							<p>
								I work remotely with businesses and agencies, with daily overlap during US business hours for calls and updates. Written briefs and shared previews keep the project moving between calls.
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
