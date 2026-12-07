import Link from "next/link";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Case Studies: Shopify, WordPress & Web Projects – Zeshan Saleem",
	description:
		"Case studies by Zeshan Saleem: the EVoptix Shopify storefront, websites for Autofocuss Marketing, the Electric Miles website, Invest Loft and Scout Court.",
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
					<h1>Case studies</h1>
					<p className="lead">
						What each client needed, what I built myself, and what visitors can see. The wider list of sites I've worked on is in the{" "}
						<Link href="/work#archive">website archive</Link>.
					</p>
				</div>
			</header>
			<section className="section" style={{ paddingTop: 0, borderTop: 0 }}>
				<div className="container">
					<h2 className="visually-hidden">All case studies</h2>
					<CaseList projects={caseStudies} />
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
