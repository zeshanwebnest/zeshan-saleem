import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { getCaseStudy, getService, services, type CaseStudy } from "@/lib/content";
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
	const examples = service.examples.map((slug) => getCaseStudy(slug)).filter((item): item is CaseStudy => Boolean(item));
	const others = services.filter((item) => item.slug !== service.slug);
	const contactHref = (inquiry: string) => `/contact?service=${inquiry}`;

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
					...(service.parts ? { hasOfferCatalog: { "@type": "OfferCatalog", name: service.h1, itemListElement: service.parts.map((part) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: part.name } })) } } : {}),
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
						<Link href={contactHref(service.inquiry)} className="button button-primary" data-cta="contact" data-service={service.inquiry} data-location="service-top">
							{service.cta}
						</Link>
						{service.parts && (
							<span className="small">
								Jump to:{" "}
								{service.parts.map((part, index) => (
									<span key={part.id}>
										{index > 0 && " · "}
										<a href={`#${part.id}`}>{part.shortName}</a>
									</span>
								))}
							</span>
						)}
					</div>
				</div>
			</header>

			<section className="section" aria-labelledby="question-heading">
				<div className="container chapter" style={{ padding: 0, borderTop: 0 }}>
					<h2 id="question-heading">{service.question}</h2>
					<div className="chapter-body">
						{service.answer.map((paragraph) => (
							<p key={paragraph}>{paragraph}</p>
						))}
						{service.included.length > 0 && (
							<>
								<h4 style={{ marginTop: 28 }}>What I can deliver</h4>
								<ul className="divided-list">
									{service.included.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</>
						)}
					</div>
				</div>
			</section>

			{service.parts?.map((part) => {
				const example = getCaseStudy(part.example);
				return (
					<section key={part.id} id={part.id} className="section" aria-labelledby={`${part.id}-heading`}>
						<div className="container chapter" style={{ padding: 0, borderTop: 0 }}>
							<h2 id={`${part.id}-heading`}>{part.name}</h2>
							<div className="chapter-body">
								<p>{part.text}</p>
								<ul className="divided-list">
									{part.included.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
								{example && (
									<p>
										<strong>Related work:</strong> <Link href={`/case-studies/${example.slug}`}>{example.name}</Link>. {part.exampleNote}
									</p>
								)}
								<Link href={contactHref(part.inquiry)} className="text-link arrow" data-cta="contact" data-service={part.inquiry} data-location={`service-${part.id}`}>
									Discuss {part.name.charAt(0).toLowerCase() + part.name.slice(1)}
								</Link>
							</div>
						</div>
					</section>
				);
			})}

			<section className="section" aria-labelledby="work-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="work-heading">Related work</h2>
						<Link href="/work" className="text-link arrow">
							All work
						</Link>
					</div>
					<CaseList projects={examples} />
				</div>
			</section>

			<section className="section" aria-labelledby="send-heading">
				<div className="container chapter" style={{ padding: 0, borderTop: 0 }}>
					<h2 id="send-heading">What to send with your inquiry</h2>
					<div className="chapter-body">
						<ul className="plain-list">
							{service.inquiryTips.map((item) => (
								<li key={item}>{item}</li>
							))}
						</ul>
						<p>
							Pricing depends on scope. See <Link href="/pricing">how projects are scoped and priced</Link>.
						</p>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand
						title="What are you looking to build?"
						text="The service will already be selected in the form, and you can change it."
						label={service.cta}
						service={service.inquiry}
						location="service-bottom"
					/>
					<p className="small" style={{ marginTop: 24 }}>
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
