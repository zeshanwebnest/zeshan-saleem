import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrowserFrame, Breadcrumbs, CtaBand, JsonLd, ProjectCard, ProjectCover } from "@/components/blocks";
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
	const others = caseStudies.filter((item) => item.slug !== project.slug);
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
					keywords: [project.platform, ...project.stack].join(", "),
					...(project.hero ? { image: absoluteUrl(project.hero.src.src) } : {}),
				}}
			/>

			<header className="page-header">
				<div className="container">
					<Breadcrumbs
						items={[
							{ name: "Case studies", href: "/case-studies" },
							{ name: project.name, href: `/case-studies/${project.slug}` },
						]}
					/>
					<div className="project-meta">
						<span className="tag">{project.platform}</span>
						{project.year && <span>{project.year}</span>}
						<span>Case study</span>
					</div>
					<h1>{project.h1}</h1>
					<p className="lead">{project.intro}</p>
					<div className="actions">
						<Link href={`/contact?service=${service.inquiry}`} className="button button-primary arrow" data-cta="contact" data-service={service.inquiry} data-location={`case-top-${project.slug}`}>
							{service.cta}
						</Link>
						{project.liveUrl && (
							<a href={project.liveUrl} className="button button-secondary external" target="_blank" rel="noopener">
								Visit {project.liveLabel}
								<span className="visually-hidden"> (opens in a new tab)</span>
							</a>
						)}
					</div>
				</div>
			</header>

			<section className="section-tight" style={{ paddingTop: 0 }} aria-label="Project screens">
				<div className="container">
					{project.hero ? (
						<figure className="case-hero">
							<BrowserFrame domain={project.cover.domain}>
								<Image src={project.hero.src} alt={project.hero.alt} priority placeholder="blur" sizes="(min-width: 1220px) 1140px, 94vw" />
							</BrowserFrame>
							{project.hero.caption && <figcaption>{project.hero.caption}</figcaption>}
						</figure>
					) : (
						<figure className="case-hero">
							<ProjectCover project={project} large />
							<figcaption>Project cover. Screenshots will be added once approved.</figcaption>
						</figure>
					)}
				</div>
			</section>

			<section className="section" aria-label="Case study">
				<div className="container case-layout">
					<div>
						{project.challenge && (
							<section className="case-chapter" aria-labelledby="challenge-heading">
								<span className="chapter-label">01 · The challenge</span>
								<h2 id="challenge-heading">What the client needed</h2>
								<div className="measure">
									<p>{project.need}</p>
									<p className="muted">{project.challenge}</p>
								</div>
							</section>
						)}

						<section className="case-chapter" aria-labelledby="approach-heading">
							<span className="chapter-label">{project.challenge ? "02" : "01"} · The approach</span>
							<h2 id="approach-heading">How I approached it</h2>
							<div className="measure">
								{project.approach.map((paragraph) => (
									<p key={paragraph}>{paragraph}</p>
								))}
							</div>
						</section>

						<section className="case-chapter" aria-labelledby="built-heading">
							<span className="chapter-label">{project.challenge ? "03" : "02"} · My contribution</span>
							<h2 id="built-heading">What I built</h2>
							<ul className="check-list measure">
								{project.built.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
							{project.pendingNote && <p className="notice">{project.pendingNote}</p>}
						</section>

						{project.visible.length > 0 && (
							<section className="case-chapter" aria-labelledby="visible-heading">
								<span className="chapter-label">{project.challenge ? "04" : "03"} · The result</span>
								<h2 id="visible-heading">{project.liveUrl ? "What visitors can see" : "What the platform includes"}</h2>
								<div className="card-grid" style={{ marginTop: 28 }}>
									{project.visible.map((feature) => (
										<div key={feature.title} className="card">
											<h3>{feature.title}</h3>
											<p className="muted">{feature.text}</p>
										</div>
									))}
								</div>
								{project.visibleSource && (
									<p className="muted" style={{ marginTop: 16, fontSize: "0.875rem" }}>
										{project.visibleSource}
									</p>
								)}
								{project.gallery.map((image) => (
									<figure key={image.alt} className="case-hero" style={{ marginTop: 32 }}>
										<BrowserFrame domain={project.cover.domain}>
											<Image src={image.src} alt={image.alt} placeholder="blur" sizes="(min-width: 1220px) 780px, 94vw" />
										</BrowserFrame>
										{image.caption && <figcaption>{image.caption}</figcaption>}
									</figure>
								))}
							</section>
						)}
					</div>

					<aside className="case-facts" aria-label="Project facts">
						<dl className="facts">
							<dt>Client</dt>
							<dd>{project.name}</dd>
							<dt>Platform</dt>
							<dd>{project.platform}</dd>
							{project.year && (
								<>
									<dt>When</dt>
									<dd>{project.year}</dd>
								</>
							)}
							<dt>Role</dt>
							<dd>{project.role}</dd>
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
						<div>
							<h4>Tech stack</h4>
							<ul className="stack-list">
								{project.stack.map((item) => (
									<li key={item}>{item}</li>
								))}
							</ul>
						</div>
					</aside>
				</div>
			</section>

			<section className="section-tight">
				<div className="container">
					<CtaBand
						title={`Need something like ${project.name}?`}
						text="Tell me about your project. The matching service will already be selected in the form, and you can change it."
						label={service.cta}
						service={service.inquiry}
						location={`case-${project.slug}`}
					/>
				</div>
			</section>

			<section className="section section-surface" aria-labelledby="more-heading">
				<div className="container">
					<div className="section-head">
						<div>
							<span className="eyebrow">Keep reading</span>
							<h2 id="more-heading">More case studies</h2>
						</div>
						<Link href="/case-studies" className="text-link arrow">
							All case studies
						</Link>
					</div>
					<div className="work-grid">
						{others.map((item) => (
							<ProjectCard key={item.slug} project={item} />
						))}
					</div>
				</div>
			</section>
		</>
	);
}
