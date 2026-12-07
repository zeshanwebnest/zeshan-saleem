import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, personSchema } from "@/components/blocks";
import { credentials, education, profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "About Zeshan Saleem | Software Engineer in Lahore",
	description:
		"Zeshan Saleem is a software engineer in Lahore building WordPress sites, themes and plugins, Shopify storefronts and Laravel applications since 2021. Experience and credentials.",
	path: "/about",
	type: "profile",
});

// Plain-English differences between the four kinds of work, for clients deciding what to ask for
const kinds = [
	{
		name: "A custom business website",
		text: "A site built for your business from your content up: what you sell, who you sell to and what you want visitors to do. It can run on WordPress or be built in PHP.",
		href: "/services/custom-website-development",
	},
	{
		name: "A WordPress theme or plugin",
		text: "An addition to a WordPress site you already have. A theme changes how pages are built and edited; a plugin adds something the site can't do yet, such as a workflow or an integration.",
		href: "/services/wordpress-development",
	},
	{
		name: "A storefront",
		text: "A Shopify store where customers find, compare and buy products. The work is mostly about how people browse your catalogue and which apps the store connects to.",
		href: "/services/shopify-development",
	},
	{
		name: "A web application",
		text: "Software people sign in to and use for work: dashboards, portals and APIs. I build these in Laravel and PHP.",
		href: "/services/laravel-development",
	},
];

// Selected roles; the full chronology is in the résumé
const roles = [
	{ when: "Sep 2021 – Sep 2022", what: "WordPress Developer, C-Zone (Rahim Yar Khan)", note: "WordPress development and customisation, testing and site management." },
	{ when: "Jun 2023 – present", what: "Full-stack WordPress and web developer, Autofocuss Marketing", note: "Remote, ongoing. Multiple websites for the agency." },
	{ when: "Jul 2023 – Nov 2026", what: "WordPress and web developer, Invest Loft", note: "Part-time, remote. Listing and transaction features." },
	{ when: "Feb 2025 – present", what: "Web Software Engineer, Sxopehit", note: "My main role. Web platforms and client work." },
	{ when: "Mar 2025 – present", what: "Web Developer (Laravel / PHP), Stellar Technologies", note: "Part-time, hybrid. Applications, APIs and dashboards." },
];

export default function AboutPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "ProfilePage",
					url: absoluteUrl("/about"),
					mainEntity: {
						...personSchema,
						hasCredential: credentials
							.filter((item) => item.name !== education.degree)
							.map((item) => ({ "@type": "EducationalOccupationalCredential", name: item.name, recognizedBy: { "@type": "Organization", name: item.issuer } })),
					},
				}}
			/>

			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "About", href: "/about" }]} />
					<div className="about-intro">
						<div>
							<h1>I’m Zeshan Saleem, a software engineer based in Lahore.</h1>
							<p className="lead">
								I started working on WordPress websites in {profile.since}. Since then, my work has grown to include custom themes and plugins, Shopify storefronts and
								Laravel applications. Some clients bring me a single website to build. With Autofocuss Marketing, I’ve worked across multiple websites as part of an
								ongoing agency relationship.
							</p>
						</div>
						<figure>
							<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} priority sizes="(min-width: 900px) 280px, 280px" />
						</figure>
					</div>
				</div>
			</header>

			<div className="container">
				<section className="chapter" aria-labelledby="hire-heading">
					<h2 id="hire-heading">What can you hire me for?</h2>
					<div className="chapter-body">
						<p>Clients often know they need “a website” but not which kind. These are the four I build, and how they differ:</p>
						<dl className="kinds">
							{kinds.map((kind) => (
								<div key={kind.name}>
									<dt>
										<Link href={kind.href}>{kind.name}</Link>
									</dt>
									<dd>{kind.text}</dd>
								</div>
							))}
						</dl>
					</div>
				</section>

				<section className="chapter" aria-labelledby="built-heading">
					<h2 id="built-heading">What have I personally built?</h2>
					<div className="chapter-body">
						<ul className="divided-list">
							<li>
								<strong>
									<Link href="/case-studies/evoptix">EVoptix</Link>
								</strong>
								I built this Shopify storefront from scratch, without a ready-made theme, including the product filters on its homepage.
							</li>
							<li>
								<strong>
									<Link href="/case-studies/autofocuss-marketing">Autofocuss Marketing</Link>
								</strong>
								Since June 2023 I’ve developed and maintained multiple websites for this agency: WordPress builds, custom themes and plugins, migrations and integrations.
							</li>
							<li>
								<strong>
									<Link href="/case-studies/electric-miles">Electric Miles</Link>
								</strong>
								I built the Electric Miles website, which introduces its EV charging products to operators, installers and drivers.
							</li>
							<li>
								<strong>
									<Link href="/case-studies/invest-loft">Invest Loft</Link>
								</strong>
								From 2023 to 2026 I built custom backend features for business listings and transactions on this marketplace for websites.
							</li>
						</ul>
						<p>
							Across my roles and client work I have delivered {profile.websitesDelivered} websites, including {profile.wordpressSites} WordPress sites and{" "}
							{profile.shopifyStores} Shopify stores. The <Link href="/work#archive">website archive</Link> lists many of them.
						</p>
					</div>
				</section>

				<section className="chapter" aria-labelledby="experience-heading">
					<h2 id="experience-heading">How has my experience developed?</h2>
					<div className="chapter-body">
						<p>
							I began in {profile.since} as a WordPress developer at C-Zone in Rahim Yar Khan, building, testing and managing sites. From 2023, while finishing my degree, I
							took on remote work: an ongoing developer role with Autofocuss Marketing, and part-time work on the Invest Loft platform.
						</p>
						<p>
							Since February 2025 my main role has been Web Software Engineer at Sxopehit, covering software engineering, IT management and technical solutions for the
							company’s web platforms and client work. Alongside it, I build Laravel and PHP applications, APIs and dashboards part-time for Stellar Technologies.
							Several of these roles run at the same time, so each one below is labelled with how I work it.
						</p>
						<ol className="timeline" aria-label="Selected roles">
							{roles.map((role) => (
								<li key={role.what}>
									<span className="when">{role.when}</span>
									<div>
										<strong>{role.what}</strong>
										<p>{role.note}</p>
									</div>
								</li>
							))}
						</ol>
						<p style={{ marginTop: 16 }}>
							The full chronology, including my other roles, is in my{" "}
							<a href={profile.resumeUrl} target="_blank" rel="noopener">
								résumé (PDF)
							</a>
							.
						</p>
					</div>
				</section>

				<section className="chapter" aria-labelledby="background-heading">
					<h2 id="background-heading">What is my background?</h2>
					<div className="chapter-body">
						<p>
							I hold a BS in Software Engineering from The Islamia University of Bahawalpur ({education.period}), with a CGPA of 3.39 out of 4.00. My final year
							project was Code Converter, a tool that converts code from one programming language to another.
						</p>
						<ul className="divided-list">
							<li>
								<strong>Web Developer Certificate</strong>
								Issued by Invest Loft in July 2023.
							</li>
							<li>
								<strong>Software Engineering Experience Certificate</strong>
								Issued by Sxopehit. It certifies my work there as a Software Engineer from 1 February 2025 to 31 January 2026.
							</li>
						</ul>
					</div>
				</section>

				<section className="chapter" aria-labelledby="next-heading">
					<h2 id="next-heading">Where to go next</h2>
					<div className="chapter-body">
						<ul className="plain-list">
							<li>
								<Link href="/services">Services</Link>, with what each one includes and related work
							</li>
							<li>
								<a href={profile.resumeUrl} target="_blank" rel="noopener">
									My current résumé (PDF)
								</a>
							</li>
							<li>
								<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
									LinkedIn
								</a>
							</li>
							<li>
								<Link href="/contact">The project form</Link>
							</li>
						</ul>
					</div>
				</section>
			</div>

			<section className="section">
				<div className="container">
					<CtaBand title="What are you looking to build?" text="Send a short brief and I’ll reply to the email address you give." label="Discuss a project" location="about-bottom" />
				</div>
			</section>
		</>
	);
}
