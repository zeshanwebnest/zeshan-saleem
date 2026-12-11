import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, WorkingWithMe } from "@/components/blocks";
import { pricing, profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Website Pricing in USD & Project Quotes | Zeshan Saleem",
	description:
		`USD pricing for WordPress websites from $${pricing.rates.wordpressWebsite.amount}, Shopify stores from $${pricing.rates.shopifyStore.amount}, and care plans from $${pricing.care.tiers.growth.monthly}/month. See what’s included and request a project quote.`,
	path: "/pricing",
});

const factors = [
	{ title: "Platform and starting point", text: "A redesign of an existing WordPress site, a new Shopify theme built from scratch and a Laravel application are scoped differently." },
	{ title: "Number of page templates", text: "Unique layouts take longer than pages that reuse a template. A design or wireframe you already have shortens the work." },
	{ title: "Custom features", text: "Product filters, listings, transactions, dashboards and APIs are quoted by feature." },
	{ title: "Integrations", text: "Payment gateways, CRMs, tracking and third-party apps each add setup and testing time." },
	{ title: "Content and migration", text: "Moving content, products or a site between hosts or platforms is scoped separately from new design work." },
	{ title: "Support after launch", text: "Fixes after launch, ongoing updates and website management can be agreed as part of the quote." },
];

const faqs = [
	{
		question: "How do I get a quote?",
		answer: "Send a short brief through the project form with your current website, if you have one. I'll reply with questions or a scoped quote.",
	},
	{
		question: "How long does a project take?",
		answer: "It depends on the number of pages, how ready your content is and the number of revisions. You'll get a timeline with the quote.",
	},
	{
		question: "Do you work with US and international clients?",
		answer: "Yes. I work remotely with clients in the US and worldwide, with daily overlap during US business hours.",
	},
	{
		question: "What should I include in my brief?",
		answer: "Your current website if you have one, what you want the site or application to do, who will use it, any pages or features that must stay as they are and your deadline. The more specific the brief, the more accurate the quote.",
	},
	{
		question: "Do you offer fixed-price quotes?",
		answer: "Yes. I give you a fixed quote for the agreed scope before work starts. We can agree separately on ongoing improvements or support.",
	},
	{
		question: "Do you also provide support after launch?",
		answer: "Yes. Fixes after launch, updates and ongoing website management can be agreed as part of the quote.",
	},
	{
		question: "Can you work on a site someone else built?",
		answer: "Yes. Redesigns, theme customization and fixes on existing WordPress sites and Shopify stores are a regular part of my work.",
	},
];

export default function PricingPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "FAQPage",
					mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Pricing", href: "/pricing" }]} />
					<h1>Pricing and quotes</h1>
					<p className="lead">
						Every project is quoted on its scope. Here is what affects the price, so you know what to include in your brief.
					</p>
					<div className="actions">
						<Link href="/contact" className="button button-primary" data-cta="contact" data-location="pricing-top">
							Request a quote
						</Link>
						<a href={`mailto:${profile.email}`} className="text-link" data-location="pricing-top">
							Or email {profile.email}
						</a>
					</div>
				</div>
			</header>

			<section className="section" aria-labelledby="usd-pricing-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="usd-pricing-heading">Development pricing in USD</h2>
					</div>
					<ul className="service-directory">
						{Object.values(pricing.rates).map((rate) => (
							<li key={rate.name} className="service-entry">
								<h3>{rate.name}</h3>
								<p><strong>{rate.unit === "hour" ? `$${rate.amount}/hr` : `From $${rate.amount}`}</strong></p>
								<ul className="plain-list">
									{rate.included.map((item) => <li key={item}>{item}</li>)}
								</ul>
							</li>
						))}
					</ul>
					<p className="panel-foot">Introductory pricing — final fixed quote after scope, no hidden charges. Payment via PayPal or bank transfer, milestone-based.</p>
				</div>
			</section>

			<section className="section" aria-label="Monthly care plans">
				<div className="container">
					{pricing.care.platforms.map((platform) => (
						<div className="chapter chapter-full" key={platform.id}>
							<h2 id={`${platform.id}-care-heading`}>{platform.name} care plans</h2>
							<div className="chapter-body">
								<table className="care-plan-table" aria-labelledby={`${platform.id}-care-heading`}>
									<thead>
										<tr>
											<th scope="col">Plan</th>
											<th scope="col">Monthly</th>
											<th scope="col">What’s included</th>
										</tr>
									</thead>
									<tbody>
										{Object.values(pricing.care.tiers).map((tier) => (
											<tr key={tier.name}>
												<th scope="row">{tier.name}</th>
												<td className="care-plan-price">${tier.monthly}/mo</td>
												<td>
													<ul className="plain-list">
														{tier === pricing.care.tiers.growth && <li>{platform.updates}</li>}
														{tier.included.map((item) => <li key={item}>{item}</li>)}
													</ul>
												</td>
											</tr>
										))}
									</tbody>
								</table>
							</div>
						</div>
					))}
				</div>
			</section>

			<section className="section" aria-labelledby="factors-heading">
				<div className="container">
				<div className="chapter">
					<h2 id="factors-heading">What affects the price</h2>
					<div className="chapter-body">
						<ul className="divided-list">
							{factors.map((factor) => (
								<li key={factor.title}>
									<strong>{factor.title}</strong>
									{factor.text}
								</li>
							))}
						</ul>
					</div>
				</div>
				</div>
			</section>

			<WorkingWithMe />

			<section className="section" aria-labelledby="faq-heading">
				<div className="container">
					<h2 id="faq-heading">Questions about quotes</h2>
					<div className="faq">
						{faqs.map((faq) => (
							<details key={faq.question}>
								<summary>{faq.question}</summary>
								<p>{faq.answer}</p>
							</details>
						))}
					</div>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand title="Get a quote for your project" text="Name, reply email and a short brief are all I need to start." label="Request a quote" location="pricing-bottom" />
				</div>
			</section>
		</>
	);
}
