import Link from "next/link";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { caseStudies } from "@/lib/content";
import { developerPages } from "@/lib/developer-pages";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Case Studies: Shopify, WordPress & Web Apps",
	description:
		"Case studies by Zeshan Saleem: the EVoptix Shopify storefront, Autofocuss Marketing websites, Electric Miles, Advantage Advokatbyrå and Invest Loft.",
	path: "/case-studies",
});

export default function CaseStudiesPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					name: "Case studies",
					url: absoluteUrl("/case-studies"),
					hasPart: caseStudies.map((item) => ({ "@type": "Article", headline: item.h1, url: absoluteUrl(`/case-studies/${item.slug}`) })),
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Case studies", href: "/case-studies" }]} />
					<h1>Case studies &amp; client results</h1>
					<p className="lead">
						See what each client needed and what I built. For more examples, browse the <Link href="/work#archive">website archive</Link>, <Link href={developerPages.wordpress.path}>WordPress client projects</Link>,
						{" "}and <Link href={developerPages.shopify.path}>Shopify builds</Link>. The <Link href="/services">services overview</Link> explains how these builds are scoped.
					</p>
				</div>
			</header>
			<section className="section" style={{ paddingTop: 0, borderTop: 0 }}>
				<div className="container">
					<h2 className="visually-hidden">All case studies</h2>
					<CaseList projects={caseStudies} />
				</div>
			</section>
			<section className="section" aria-labelledby="about-cases-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="about-cases-heading">How to read these case studies</h2>
						<div className="chapter-body">
							<p>
								Each case study separates what the client needed, what I personally built and what visitors can see on the live site. Where I only maintain or extend a site, the page says so.
								The projects cover <Link href="/services/shopify-development">Shopify storefront development</Link>, <Link href="/services/wordpress-development">WordPress websites, themes and plugins</Link>,{" "}
								<Link href="/services/custom-website-development">custom websites</Link> and <Link href="/services/laravel-development">Laravel web applications</Link>.
							</p>
							<p>
								For practical advice on the same topics, read the <Link href="/blog">guides for website owners</Link>, or see <Link href="/pricing">how quotes work</Link> before you send a brief.
							</p>
						</div>
					</div>
				</div>
			</section>
			<section className="section">
				<div className="container">
					<CtaBand title="What are you looking to build?" text="Send a short brief about the site, store or application you have in mind." label="Discuss a project" location="case-studies" />
				</div>
			</section>
		</>
	);
}
