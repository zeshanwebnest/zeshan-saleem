import Link from "next/link";
import ArchiveTabs from "@/components/ArchiveTabs";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { absoluteUrl } from "@/lib/site";
import { archive, archiveCategories, caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Work: WordPress, Shopify & Web App Projects",
	description:
		"Zeshan Saleem's work: the EVoptix Shopify storefront, multiple sites for Autofocuss Marketing, the Electric Miles website, and an archive of client sites.",
	path: "/work",
});


export default function WorkPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "CollectionPage",
					name: "Work by Zeshan Saleem",
					url: absoluteUrl("/work"),
					mainEntity: {
						"@type": "ItemList",
						itemListElement: caseStudies.filter((item) => item.indexable).map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, url: absoluteUrl(`/case-studies/${item.slug}`) })),
					},
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Work", href: "/work" }]} />
					<h1>Selected work: WordPress, Shopify &amp; web apps</h1>
					<p className="lead">
						Projects I can explain in detail, each with its own <Link href="/case-studies">case study</Link>, followed by an archive of other client sites I have built or
						worked on.
					</p>
				</div>
			</header>

			<section className="section" style={{ paddingTop: 0, borderTop: 0 }} aria-labelledby="featured-heading">
				<div className="container">
					<h2 id="featured-heading" className="visually-hidden">
						Case studies
					</h2>
					<CaseList projects={caseStudies} />
				</div>
			</section>

			<section id="archive" className="section" aria-labelledby="archive-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="archive-heading">Website archive</h2>
						<p>
							Client sites I have built or worked on. Owners may have changed some of these sites since my involvement.
						</p>
					</div>
					<ArchiveTabs groups={archiveCategories.map((category) => ({ category, sites: archive.filter((site) => site.category === category) }))} />
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand title="What are you looking to build?" text="Tell me what you want to build or improve, and share your current site if you have one." label="Discuss a project" location="work" />
				</div>
			</section>
		</>
	);
}
