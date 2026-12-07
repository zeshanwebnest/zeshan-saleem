import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, JsonLd, ProjectCard } from "@/components/blocks";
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
	const metadata = pageMetadata({ title: project.seoTitle, description: project.seoDescription, path: `/work/${project.slug}`, type: "article" });
	// Thin case studies stay out of search results until their content is confirmed; links are still followed.
	return project.indexable ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function CaseStudyPage({ params }: Props) {
	const project = getCaseStudy((await params).slug);
	if (!project) notFound();
	const service = getService(project.service)!;
	const next = caseStudies.filter((item) => item.slug !== project.slug);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "CreativeWork",
					name: project.h1,
					description: project.seoDescription,
					url: absoluteUrl(`/work/${project.slug}`),
					creator: { "@id": absoluteUrl("/#person") },
					...(project.hero ? { image: absoluteUrl(project.hero.src.src) } : {}),
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs
						items={[
							{ name: "Work", href: "/work" },
							{ name: project.name, href: `/work/${project.slug}` },
						]}
					/>
					<div className="project-meta">
						<span className="tag">{project.platform}</span>
						{project.year && <span>{project.year}</span>}
					</div>
					<h1>{project.h1}</h1>
					<p className="lead">{project.intro}</p>
					<div className="actions">
						{project.liveUrl && (
							<a href={project.liveUrl} className="button button-secondary external" target="_blank" rel="noopener">
								View live store: {project.liveLabel}
								<span className="visually-hidden"> (opens in a new tab)</span>
							</a>
						)}
						<Link href={`/services/${service.slug}`} className="text-link arrow">
							{service.name}
						</Link>
					</div>
				</div>
			</header>

			<section className="section-tight" style={{ paddingTop: 0 }} aria-label="Project screens">
				<div className="container">
					{project.hero ? (
						<figure className="shot">
							<Image src={project.hero.src} alt={project.hero.alt} priority placeholder="blur" sizes="(min-width: 1220px) 1140px, 94vw" />
							{project.hero.caption && <figcaption>{project.hero.caption}</figcaption>}
						</figure>
					) : (
						<div className="shot">
							<div className="shot-pending" style={{ aspectRatio: "21 / 9" }}>
								<div>
									<strong>{project.name}</strong>
									Screens being prepared
								</div>
							</div>
						</div>
					)}
				</div>
			</section>

			<section className="section" aria-labelledby="brief-heading">
				<div className="container split split-wide">
					<div className="measure">
						{project.need && (
							<>
								<h2 id="brief-heading">What the client needed</h2>
								<p>{project.need}</p>
							</>
						)}
						<h2 id={project.need ? undefined : "brief-heading"} style={project.need ? { marginTop: "1.2em" } : undefined}>
							What I built
						</h2>
						<ul className="check-list">
							{project.built.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						{project.pendingNote && <p className="notice">{project.pendingNote}</p>}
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
					</aside>
				</div>
			</section>

			{project.visible.length > 0 && (
				<section className="section section-surface" aria-labelledby="visible-heading">
					<div className="container">
						<h2 id="visible-heading">{project.liveUrl ? "What visitors can see" : "What the platform includes"}</h2>
						<div className="card-grid card-grid-3" style={{ marginTop: 32 }}>
							{project.visible.map((feature) => (
								<div key={feature.title} className="card">
									<h3>{feature.title}</h3>
									<p className="muted">{feature.text}</p>
								</div>
							))}
						</div>
						{project.gallery.map((image) => (
							<figure key={image.alt} className="shot" style={{ marginTop: 32 }}>
								<Image src={image.src} alt={image.alt} placeholder="blur" sizes="(min-width: 1220px) 1140px, 94vw" />
								{image.caption && <figcaption>{image.caption}</figcaption>}
							</figure>
						))}
					</div>
				</section>
			)}

			<section className="section">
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

			<section className="section-tight section-surface" aria-labelledby="more-heading">
				<div className="container">
					<h2 id="more-heading">More work</h2>
					<div className="work-grid" style={{ marginTop: 24 }}>
						{next.map((item) => (
							<ProjectCard key={item.slug} project={item} />
						))}
					</div>
				</div>
			</section>
		</>
	);
}
