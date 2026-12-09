import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/blocks";
import { profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Website Project Pricing & Quotes – Zeshan Saleem",
	description:
		"How Zeshan Saleem scopes and quotes WordPress, Shopify and Laravel projects, what affects the price, and how to request a quote for your website.",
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
		question: "Do you work with clients outside Pakistan?",
		answer: "Yes. I'm based in Lahore and work with local clients and remote clients abroad.",
	},
	{
		question: "What should I include in my brief?",
		answer: "Your current website if you have one, what you want the site or application to do, who will use it, any pages or features that must stay as they are and your deadline. The more specific the brief, the more accurate the quote.",
	},
	{
		question: "Do you offer fixed-price quotes or hourly work?",
		answer: "That depends on the project. Well-defined builds are usually scoped as a whole, while ongoing improvements and support can be agreed separately. I explain which option fits when I reply to your brief.",
	},
	{
		question: "Do you also provide support after launch?",
		answer: "Yes. Fixes after launch, updates and ongoing website management can be agreed as part of the quote.",
	},
	{
		question: "Can you work on a site someone else built?",
		answer: "Yes. Redesigns, theme customisation and fixes on existing WordPress sites and Shopify stores are a regular part of my work.",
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
