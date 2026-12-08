import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CaseList, CtaBand, JsonLd, TypeCover } from "@/components/blocks";
import { hasProjectArt, ProjectArt } from "@/components/ProjectArt";
import { caseStudies, getCaseStudy, getService } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return caseStudies.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const project = getCaseStudy((await params).slug);
	if (!project) return {};
	const metadata = pageMetadata({ title: project.seoTitle, description: project.seoDescription, path: `/case-studies/${project.slug}`, type: "article" });
	// Thin case studies stay out of search results until their content is confirmed; links are still followed.
	return project.indexable ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function CaseStudyPage({ params }: Props) {
	const project = getCaseStudy((await params).slug);
	if (!project) notFound();
	const service = getService(project.service)!;
	const others = caseStudies.filter((item) => item.slug !== project.slug && item.featured).slice(0, 2);
	const url = absoluteUrl(`/case-studies/${project.slug}`);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "Article",
					headline: project.h1,
					description: project.seoDescription,
					url,
					mainEntityOfPage: url,
					author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: "Zeshan Saleem", url: absoluteUrl("/about") },
					about: { "@type": "CreativeWork", name: project.name, ...(project.liveUrl ? { url: project.liveUrl } : {}) },
					...(project.hero ? { image: absoluteUrl(project.hero.src.src) } : {}),
				}}
			/>

			<header className="page-header">
				<div className="container">
					<Breadcrumbs
						items={[
							{ name: "Work", href: "/work" },
							{ name: project.name, href: `/case-studies/${project.slug}` },
						]}
					/>
					<p className="post-meta">{["Case study", project.platform, project.year].filter(Boolean).join(" · ")}</p>
					<h1>{project.h1}</h1>
					<p className="lead">{project.intro}</p>
					<div className="actions">
						{project.liveUrl && (
							<a href={project.liveUrl} className="button button-secondary external" target="_blank" rel="noopener">
								Visit {project.liveLabel}
								<span className="visually-hidden"> (opens in a new tab)</span>
							</a>
						)}
						<Link href={`/contact?service=${service.inquiry}`} className="text-link arrow" data-cta="contact" data-service={service.inquiry} data-location={`case-top-${project.slug}`}>
							{service.cta}
						</Link>
					</div>
				</div>
			</header>

			<div className="container">
				{project.hero ? (
					<figure className="shot">
						<Image src={project.hero.src} alt={project.hero.alt} priority placeholder="blur" sizes="(min-width: 1260px) 1180px, 94vw" />
						{project.hero.caption && <figcaption>{project.hero.caption}</figcaption>}
					</figure>
				) : hasProjectArt(project.slug) ? (
					<figure className="shot">
						<div className="art-hero">
							<ProjectArt slug={project.slug} />
						</div>
						<figcaption>Illustration. Screenshots of the site will be added once approved.</figcaption>
					</figure>
				) : (
					<TypeCover project={project} />
				)}
			</div>

			<section className="section" style={{ borderTop: 0 }} aria-label="Case study">
				<div className="container case-layout">
					<div>
						{project.need && (
							<section className="case-section" aria-labelledby="brief-heading">
								<span className="label">The brief</span>
								<h2 id="brief-heading">What the client needed</h2>
								<p>{project.need}</p>
							</section>
						)}

						<section className="case-section" aria-labelledby="built-heading">
							<span className="label">My contribution</span>
							<h2 id="built-heading">What I built</h2>
							<ul className="divided-list">
								{project.built.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
							{project.relatedSites && (
								<>
									<h4 style={{ marginTop: 24 }}>Sites in my project records</h4>
									<ul className="plain-list">
										{project.relatedSites.map((site) => (
											<li key={site.domain}>
												<a href={site.url} target="_blank" rel="noopener" className="external">
													{site.domain}
													<span className="visually-hidden"> (opens in a new tab)</span>
												</a>
												{site.note && <span className="small"> ({site.note})</span>}
											</li>
										))}
									</ul>
								</>
							)}
							{project.pendingNote && <p className="notice">{project.pendingNote}</p>}
						</section>

						{project.visible.length > 0 && (
							<section className="case-section" aria-labelledby="visible-heading">
								<span className="label">On the site</span>
								<h2 id="visible-heading">{project.liveUrl ? "What visitors can see" : "What the platform included"}</h2>
								<ul className="divided-list">
									{project.visible.map((feature) => (
										<li key={feature.title}>
											<strong>{feature.title}</strong>
											{feature.text}
										</li>
									))}
								</ul>
								{project.visibleSource && <p className="small">{project.visibleSource}</p>}
								{project.gallery.map((image) => (
									<figure key={image.alt} className="shot" style={{ marginTop: 28 }}>
										<Image src={image.src} alt={image.alt} placeholder="blur" sizes="(min-width: 1260px) 780px, 94vw" />
										{image.caption && <figcaption>{image.caption}</figcaption>}
									</figure>
								))}
							</section>
						)}
					</div>

					<aside className="case-aside" aria-label="Project facts">
						<dl className="facts">
							<dt>Client</dt>
							<dd>{project.name}</dd>
							{project.platform && (
								<>
									<dt>Platform</dt>
									<dd>{project.platform}</dd>
								</>
							)}
							{project.year && (
								<>
									<dt>When</dt>
									<dd>{project.year}</dd>
								</>
							)}
							<dt>Role</dt>
							<dd>{project.role}</dd>
							{project.traffic && (
								<>
									<dt>Traffic</dt>
									<dd>{project.traffic}</dd>
								</>
							)}
							<dt>Service</dt>
							<dd>
								<Link href={`/services/${service.slug}`}>{service.name}</Link>
							</dd>
							{project.liveUrl && (
								<>
									<dt>Live site</dt>
									<dd>
										<a href={project.liveUrl} target="_blank" rel="noopener" className="external">
											{project.liveLabel}
											<span className="visually-hidden"> (opens in a new tab)</span>
										</a>
									</dd>
								</>
							)}
						</dl>
						{project.stack.length > 0 && (
							<>
								<h4>Tools</h4>
								<p className="small" style={{ margin: 0 }}>
									{project.stack.join(", ")}
								</p>
							</>
						)}
					</aside>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand
						title="What are you looking to build?"
						text="The matching service will already be selected in the form, and you can change it."
						label={service.cta}
						service={service.inquiry}
						location={`case-${project.slug}`}
					/>
				</div>
			</section>

			{others.length > 0 && (
				<section className="section" aria-labelledby="more-heading">
					<div className="container">
						<div className="section-head">
							<h2 id="more-heading">More work</h2>
							<Link href="/work" className="text-link arrow">
								View all work
							</Link>
						</div>
						<CaseList projects={others} />
					</div>
				</section>
			)}
		</>
	);
}
