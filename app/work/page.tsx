import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, ProjectCard } from "@/components/blocks";
import { archive, archiveCategories, caseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Selected WordPress, Shopify & Laravel Projects – Zeshan Saleem",
	description:
		"Case studies and a website archive by Zeshan Saleem: the EVoptix custom Shopify storefront, Invest Loft listing features, and WordPress and Shopify sites.",
	path: "/work",
});

const slug = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");

export default function WorkPage() {
	return (
		<>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Work", href: "/work" }]} />
					<h1>Selected work</h1>
					<p className="lead">
						Three featured projects, each with a full <Link href="/case-studies">case study</Link>, followed by an archive of WordPress, Shopify and local business websites I have built or worked on.
					</p>
				</div>
			</header>

			<section className="section-tight" aria-labelledby="featured-heading">
				<div className="container">
					<h2 id="featured-heading" className="visually-hidden">
						Featured projects
					</h2>
					<div className="work-grid">
						{caseStudies.map((project, index) => (
							<ProjectCard key={project.slug} project={project} featured={index === 0} priority={index === 0} />
						))}
					</div>
				</div>
			</section>

			<section className="section" aria-labelledby="archive-heading">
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
					{archiveCategories.map((category) => {
						const sites = archive.filter((site) => site.category === category);
						return (
							<section key={category} id={slug(category)} aria-labelledby={`${slug(category)}-heading`}>
								<h3 id={`${slug(category)}-heading`}>
									{category} <span className="muted">({sites.length})</span>
								</h3>
								<ul className="archive-grid">
									{sites.map((site) => (
										<li key={site.domain} className="archive-item">
											{site.image ? (
												<Image src={site.image} alt={`${site.domain} homepage`} width={800} height={500} sizes="(min-width: 1200px) 270px, (min-width: 600px) 45vw, 92vw" loading="lazy" />
											) : (
												<div className="no-shot" aria-hidden="true">
													{site.domain.replace(/^www\./, "").split(".")[0].replace(/-/g, " ")}
												</div>
											)}
											<p>
												<a href={site.url} target="_blank" rel="noopener" className="external">
													{site.domain}
													<span className="visually-hidden"> (opens in a new tab)</span>
												</a>
											</p>
										</li>
									))}
								</ul>
							</section>
						);
					})}
				</div>
			</section>

			<section className="section-tight" style={{ paddingTop: 0 }}>
				<div className="container">
					<CtaBand
						title="Have a similar project?"
						text="Tell me what you want to build or improve, and share your current site if you have one."
						label="Discuss my project"
						location="work"
					/>
				</div>
			</section>
		</>
	);
}
