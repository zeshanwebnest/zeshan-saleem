import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { getCaseStudy, getService, pricing, serviceAreas, services, type CaseStudy, type ServiceSlug } from "@/lib/content";
import { blogPosts } from "@/lib/blog-posts";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const priceSummaries: Record<ServiceSlug, string> = {
	"wordpress-development": `Websites from $${pricing.rates.wordpressWebsite.amount} · Care plans from $${pricing.care.tiers.basic.monthly}/mo`,
	"shopify-development": `Stores from $${pricing.rates.shopifyStore.amount} · Theme customization from $${pricing.rates.shopifyTheme.amount} · Care plans from $${pricing.care.tiers.basic.monthly}/mo`,
	"custom-website-development": `Projects from $${pricing.rates.wordpressWebsite.amount}`,
	"laravel-development": `Hourly $${pricing.rates.hourly.amount}/hr · fixed quote per project`,
};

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
	const guides = blogPosts.filter((post) => post.service === service.slug).slice(0, 3);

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
					areaServed: serviceAreas,
					...(service.parts ? { hasOfferCatalog: { "@type": "OfferCatalog", name: service.h1, itemListElement: service.parts.map((part) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: part.name } })) } } : {}),
				}}
			/>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: service.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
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
					<p className="small"><Link href="/pricing">{priceSummaries[service.slug]}</Link></p>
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
				<div className="container">
				<div className="chapter">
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
				</div>
			</section>

			{service.parts?.map((part) => {
				const example = getCaseStudy(part.example);
				return (
					<section key={part.id} id={part.id} className="section" aria-labelledby={`${part.id}-heading`}>
						<div className="container">
				<div className="chapter">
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
									Discuss {part.name}
								</Link>
							</div>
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

			<section className="section" aria-labelledby="process-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="process-heading">{service.processHeading}</h2>
						<div className="chapter-body">
							<ol className="plain-list">
								<li><strong>Brief.</strong> You send the goal, your current site and any deadline through the project form.</li>
								<li><strong>Plan.</strong> I reply with questions, a suggested approach and how the work would be scoped.</li>
								<li><strong>Build.</strong> I work in stages you can review, starting with the pages or features that matter most.</li>
								<li><strong>Test.</strong> Devices, forms, integrations and the technical SEO basics are checked before launch.</li>
								<li><strong>Launch and support.</strong> I handle the launch, then fix issues and can keep supporting the site.</li>
							</ol>
							<p>
								I work remotely with clients in the US and worldwide, with daily overlap during US business hours. Read <Link href="/about">more about me</Link> or see <Link href="/case-studies">all case studies</Link>.
							</p>
						</div>
					</div>
				</div>
			</section>

			<section className="section" aria-labelledby="faq-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="faq-heading">Frequently asked questions</h2>
						<div className="chapter-body">
							{service.faqs.map((faq) => (
								<div key={faq.question} style={{ marginBottom: 22 }}>
									<h3 style={{ fontSize: "1.05rem", marginBottom: 6 }}>{faq.question}</h3>
									<p>{faq.answer}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{guides.length > 0 && (
				<section className="section" aria-labelledby="guides-heading">
					<div className="container">
						<div className="chapter">
							<h2 id="guides-heading">Guides on this topic</h2>
							<div className="chapter-body">
								<ul className="divided-list">
									{guides.map((post) => (
										<li key={post.slug}>
											<Link href={`/blog/${post.slug}`} className="text-link arrow">{post.title}</Link>
										</li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</section>
			)}

			<section className="section" aria-labelledby="send-heading">
				<div className="container">
				<div className="chapter">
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
