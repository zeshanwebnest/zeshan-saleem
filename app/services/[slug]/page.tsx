import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, JsonLd, ProjectCard } from "@/components/blocks";
import { getCaseStudy, getService, services } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const service = getService((await params).slug);
	if (!service) return {};
	return pageMetadata({ title: service.seoTitle, description: service.seoDescription, path: `/services/${service.slug}` });
}

export default async function ServicePage({ params }: Props) {
	const service = getService((await params).slug);
	if (!service) notFound();
	const example = getCaseStudy(service.exampleSlug)!;
	const contactHref = `/contact?service=${service.inquiry}`;
	const others = services.filter((item) => item.slug !== service.slug);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "Service",
					name: service.h1,
					description: service.seoDescription,
					url: absoluteUrl(`/services/${service.slug}`),
					provider: { "@id": absoluteUrl("/#person") },
					areaServed: ["Pakistan", "Worldwide"],
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs
						items={[
							{ name: "Services", href: "/services" },
							{ name: service.name, href: `/services/${service.slug}` },
						]}
					/>
					<h1>{service.h1}</h1>
					<p className="lead">{service.opening}</p>
					<div className="actions">
						<Link href={contactHref} className="button button-primary" data-cta="contact" data-service={service.inquiry} data-location="service-top">
							{service.cta}
						</Link>
						<Link href={`/case-studies/${example.slug}`} className="text-link arrow">
							See the {example.name} project
						</Link>
					</div>
				</div>
			</header>

			<section className="section section-surface" aria-labelledby="problems-heading">
				<div className="container">
					<h2 id="problems-heading">Problems I can solve</h2>
					<div className="card-grid" style={{ marginTop: 32 }}>
						{service.problems.map((problem) => (
							<div key={problem.title} className="card">
								<h3>{problem.title}</h3>
								<p className="muted">{problem.text}</p>
							</div>
						))}
					</div>
				</div>
			</section>

			<section className="section" aria-labelledby="example-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="example-heading">Example project</h2>
						<p>{service.exampleNote}</p>
					</div>
					<div className="work-grid">
						<ProjectCard project={example} featured />
					</div>
				</div>
			</section>

			<section className="section section-surface" aria-labelledby="scope-heading">
				<div className="container split">
					<div>
						<h2 id="scope-heading">What I can deliver</h2>
						<ul className="check-list">
							{service.deliverables.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
					</div>
					<div>
						<h2>What to send with your inquiry</h2>
						<p className="muted">These details help me reply with specific next steps rather than general questions.</p>
						<ul className="check-list">
							{service.inquiryTips.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						<p className="muted">
							Pricing depends on scope. See <Link href="/pricing">how projects are scoped and priced</Link>.
						</p>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand
						title={`Ready to talk about your ${service.inquiry === "laravel" ? "application" : service.inquiry === "shopify" ? "store" : "site"}?`}
						text="Send a short brief. The service is already selected in the form, and you can change it."
						label={service.cta}
						service={service.inquiry}
						location="service-bottom"
					/>
					<p className="section-foot muted">
						Other services:{" "}
						{others.map((item, index) => (
							<span key={item.slug}>
								{index > 0 && " · "}
								<Link href={`/services/${item.slug}`}>{item.name}</Link>
							</span>
						))}
					</p>
				</div>
			</section>
		</>
	);
}
