import Link from "next/link";
import CarePlanTable from "@/components/CarePlanTable";
import { Breadcrumbs, CaseList, CtaBand, JsonLd } from "@/components/blocks";
import { blogPosts } from "@/lib/blog-posts";
import { getCaseStudy, pricing, serviceAreas, type Service, type ServiceSlug } from "@/lib/content";
import { costGuides } from "@/lib/cost-guides";
import type { DeveloperLanding } from "@/lib/developer-pages";
import { relatedServiceLinks } from "@/lib/service-navigation";
import { absoluteUrl } from "@/lib/site";

const carePriceSummary = `Care plans from $${pricing.care.tiers.basic.monthly}/mo`;
const priceSummaries: Record<ServiceSlug, string> = {
	"wordpress-development": `Websites from $${pricing.rates.wordpressWebsite.amount} · ${carePriceSummary}`,
	"woocommerce-development": "WooCommerce store work quoted after your brief",
	"shopify-development": `Stores from $${pricing.rates.shopifyStore.amount} · Theme customization from $${pricing.rates.shopifyTheme.amount} · ${carePriceSummary}`,
	"woocommerce-to-shopify-migration": "Fixed quote after a store audit",
	"wordpress-migration": "Fixed quote after a site review",
	"white-label-development": "Scoped quotes and milestone billing",
	"custom-website-development": `Projects from $${pricing.rates.wordpressWebsite.amount}`,
	"laravel-development": `Hourly $${pricing.rates.hourly.amount}/hr · fixed quote per project`,
	"wordpress-care-plans": carePriceSummary,
	"shopify-care-plans": carePriceSummary,
	"speed-optimization": `Speed optimization from $${pricing.rates.speedOptimization.amount}`,
};

const serviceProcess = [
	{ label: "Brief.", text: "You send the goal, your current site and any deadline through the project form." },
	{ label: "Plan.", text: "I reply with questions, a suggested approach and how the work would be scoped." },
	{ label: "Build.", text: "I work in stages you can review, starting with the pages or features that matter most." },
	{ label: "Test.", text: "Devices, forms, integrations and the technical SEO basics are checked before launch." },
	{ label: "Launch and support.", text: "I handle the launch, then fix issues and can keep supporting the site." },
];

const developerProcess = [
	{ label: "Brief.", text: "You tell me what you need, share your current site or store, and flag any deadline." },
	{ label: "Fixed quote.", text: "I confirm the scope, timeline, fixed price, and milestones before starting." },
	{ label: "Staging preview.", text: "I build the agreed work on staging or in a preview and share it for your review." },
	{ label: "Launch.", text: "I test the agreed features and publish once you approve the preview." },
	{ label: "Support.", text: "I can handle agreed fixes, updates, or ongoing care after launch." },
];

export default function ServicePageTemplate(props: { service: Service } | DeveloperLanding) {
	const { service } = props;
	const landing = "path" in props ? props : undefined;
	const path = landing?.path ?? `/services/${service.slug}`;
	const carePlatform = pricing.care.platforms.find((platform) => platform.id === service.carePlatform);
	const relatedServices = relatedServiceLinks[path];
	const offers = carePlatform
		? Object.values(pricing.care.tiers).map((tier) => ({
			"@type": "Offer",
			name: tier.name,
			price: tier.monthly,
			priceCurrency: "USD",
			priceSpecification: { "@type": "UnitPriceSpecification", price: tier.monthly, priceCurrency: "USD", unitText: "month" },
		}))
		: service.slug === "speed-optimization"
			? { "@type": "Offer", priceSpecification: { "@type": "PriceSpecification", minPrice: pricing.rates.speedOptimization.amount, priceCurrency: "USD" } }
			: undefined;

	const examples = service.examples
		.map((project) => typeof project === "string" ? getCaseStudy(project) : project)
		.filter((project) => project !== undefined);
	const contactHref = (inquiry: string) => `/contact?service=${inquiry}`;
	const guides = landing
		? landing.guideSlugs.map((slug) => blogPosts.find((post) => post.slug === slug)).filter((post) => post !== undefined)
		: blogPosts.filter((post) => post.service === service.slug).slice(0, 3);
	const costGuide = Object.values(costGuides).find((guide) => guide.service === service.slug);
	const process = service.process ?? (landing ? developerProcess : serviceProcess);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "Service",
					name: service.h1,
					description: service.seoDescription,
					url: absoluteUrl(path),
					provider: { "@id": absoluteUrl("/#person") },
					areaServed: serviceAreas,
					...(offers ? { offers } : {}),
					...(service.parts ? { hasOfferCatalog: { "@type": "OfferCatalog", name: service.h1, itemListElement: service.parts.map((part) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: part.name } })) } } : {}),
				}}
			/>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: service.faqs.map(({ question, answer, link }) => ({
						"@type": "Question",
						name: question,
						acceptedAnswer: { "@type": "Answer", text: link ? `${answer} ${link.name}.` : answer },
					})),
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs
						items={[
							{ name: "Services", href: "/services" },
							{ name: service.name, href: path },
						]}
					/>
					<h1>{service.h1}</h1>
					<p className="lead">{service.opening}</p>
					<p className="small"><Link href="/pricing">{landing?.priceSummary ?? priceSummaries[service.slug]}</Link></p>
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
									<h3 style={{ marginTop: 28 }}>What I can deliver</h3>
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

			{carePlatform && (
				<section className="section" aria-labelledby="care-plans-heading">
					<div className="container">
						<div className="chapter chapter-full">
							<h2 id="care-plans-heading">Compare {carePlatform.name} care plans</h2>
							<div className="chapter-body">
								<CarePlanTable platform={carePlatform} headingId="care-plans-heading" />
							</div>
						</div>
					</div>
				</section>
			)}

			{relatedServices && (
				<section className="section" aria-labelledby="related-services-heading">
					<div className="container">
						<div className="chapter">
							<h2 id="related-services-heading">Related services</h2>
							<div className="chapter-body">
								<ul className="divided-list">
									{relatedServices.map(({ name, href }) => (
										<li key={href}><Link href={href} className="text-link arrow">{name}</Link></li>
									))}
								</ul>
							</div>
						</div>
					</div>
				</section>
			)}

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

			{examples.length > 0 && (
				<section className="section" aria-labelledby="work-heading">
					<div className="container">
						<div className="section-head">
							<h2 id="work-heading">Related work</h2>
							<Link href="/work" className="text-link arrow">
								All work
							</Link>
						</div>
						{landing && <p className="panel-intro">{landing.portfolioSummary}</p>}
						<CaseList projects={examples} />
					</div>
				</section>
			)}

			<section className="section" aria-labelledby="process-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="process-heading">{service.processHeading}</h2>
						<div className="chapter-body">
							<ol className="plain-list">
								{process.map(({ label, text }) => (
									<li key={label}><strong>{label}</strong> {text}</li>
								))}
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
									<p>{faq.answer}{faq.link && <>{" "}<Link href={faq.link.href}>{faq.link.name}</Link>.</>}</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{(costGuide || guides.length > 0) && (
				<section className="section" aria-labelledby="guides-heading">
					<div className="container">
						<div className="chapter">
							<h2 id="guides-heading">Guides on this topic</h2>
							<div className="chapter-body">
								<ul className="divided-list">
									{costGuide && <li><Link href={costGuide.path} className="text-link arrow">{costGuide.title}</Link></li>}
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
							{service.projectPricing ? (
								<>
									<h3>Pricing and project scope</h3>
									<p>{service.projectPricing.note}</p>
									<ul className="divided-list">
										{service.projectPricing.links.map(({ name, href }) => <li key={href}><Link href={href}>{name}</Link></li>)}
									</ul>
									<p>Send your store details through the <Link href="/contact">project inquiry form</Link>.</p>
								</>
							) : (
								<p>
									{landing ? "Pricing depends on the scope of your project." : carePlatform ? <>See <Link href="/pricing">all monthly care plans and project rates</Link>.</> : <>Pricing depends on scope. See <Link href="/pricing">how projects are scoped and priced</Link>.</>}
								</p>
							)}
						</div>
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand
						title={service.ctaHeading ?? "What are you looking to build?"}
						text="The service will already be selected in the form, and you can change it."
						label="Send a project brief"
						service={service.inquiry}
						location="service-bottom"
					/>
				</div>
			</section>
		</>
	);
}
