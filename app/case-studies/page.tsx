import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, ProjectCard } from "@/components/blocks";
import { caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Case Studies: Shopify, WordPress & Laravel – Zeshan Saleem",
	description:
		"In-depth case studies by Zeshan Saleem: the EVoptix custom Shopify storefront, Invest Loft's listing and transaction features, and the Scout Court Laravel app.",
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
					<span className="eyebrow">Case studies</span>
					<h1>
						How the work was <em>built</em>
					</h1>
					<p className="lead">
						Each case study covers what the client needed, how I approached it, what I built myself, and what visitors can see. For a wider view of my work, see
						the <Link href="/work">website archive</Link>.
					</p>
				</div>
			</header>

			<section className="section-tight" style={{ paddingTop: 0 }}>
				<div className="container">
					<h2 className="visually-hidden">All case studies</h2>
					<div className="work-grid">
						{caseStudies.map((project, index) => (
							<ProjectCard key={project.slug} project={project} featured={index === 0} priority={index === 0} />
						))}
					</div>
				</div>
			</section>

			<section className="section-tight">
				<div className="container">
					<CtaBand
						title="Want your project to be the next case study?"
						text="Send a short brief about the site, store or application you have in mind."
						label="Discuss my project"
						location="case-studies"
					/>
				</div>
			</section>
		</>
	);
}
