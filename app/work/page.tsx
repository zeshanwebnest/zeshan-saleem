import Link from "next/link";
import ArchiveMarquee, { ROW_SIZE } from "@/components/ArchiveMarquee";
import { Breadcrumbs, CaseList, CtaBand } from "@/components/blocks";
import { archive, archiveCategories, caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Work: Websites, Shopify Stores & Web Apps – Zeshan Saleem",
	description:
		"Zeshan Saleem's work: the EVoptix Shopify storefront, multiple sites for Autofocuss Marketing, the Electric Miles website, and an archive of client sites.",
	path: "/work",
});

const slug = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");

export default function WorkPage() {
	return (
		<>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Work", href: "/work" }]} />
					<h1>Work</h1>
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
					<ul className="archive-nav" aria-label="Archive categories">
						{archiveCategories.map((category) => (
							<li key={category}>
								<a href={`#${slug(category)}`}>{category}</a>
							</li>
						))}
					</ul>
					{archiveCategories.map((category, index) => {
						const sites = archive.filter((site) => site.category === category);
						// Rows alternate left/right across the whole archive, not just within a category
						const rowsBefore = archiveCategories.slice(0, index).reduce((total, previous) => total + Math.ceil(archive.filter((site) => site.category === previous).length / ROW_SIZE), 0);
						return (
							<section key={category} id={slug(category)} aria-labelledby={`${slug(category)}-heading`}>
								<h3 id={`${slug(category)}-heading`}>
									{category} <span className="small">({sites.length})</span>
								</h3>
								<ArchiveMarquee sites={sites} startReversed={rowsBefore % 2 === 1} />
							</section>
						);
					})}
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
