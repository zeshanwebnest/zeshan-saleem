import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, personSchema } from "@/components/blocks";
import ProjectScroller, { type ScrollerItem } from "@/components/ProjectScroller";
import { ProjectArt } from "@/components/ProjectArt";
import { caseStudies, credentials, education, getService, profile } from "@/lib/content";
import { developerPages } from "@/lib/developer-pages";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "About Zeshan Saleem | WordPress & Shopify Developer",
	description:
		"Meet Zeshan Saleem, a freelance developer building WordPress websites, Shopify stores, and Laravel apps since 2021 for businesses in the US and worldwide.",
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
		text: "A Shopify store where customers find, compare and buy products. The work is mostly about how people browse your catalog and which apps the store connects to.",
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
	{ when: "Ongoing", what: "WordPress developer, Advantage Advokatbyrå (Stockholm)", note: "Client project. I built the whole Swedish and English website and maintain it; it gets 7,000+ visits a month." },
	{ when: "Ongoing", what: "Web developer, Premier Solution Hub", note: "Project-based work, taken on project by project." },
	{ when: "Sep 2021 – Sep 2022", what: "WordPress Developer, C-Zone (Rahim Yar Khan)", note: "WordPress development and customization, testing and site management." },
	{ when: "Jun 2023 – present", what: "Full-stack WordPress and web developer, Autofocuss Marketing", note: "Remote, ongoing. Multiple websites for the agency." },
	{ when: "Jul 2023 – Nov 2026", what: "WordPress and web developer, Invest Loft", note: "Part-time, remote. Listing and transaction features." },
	{ when: "Feb 2025 – present", what: "Web Software Engineer, Sxopehit", note: "My main role. Web platforms and client work." },
	{ when: "Mar 2025 – present", what: "Web Developer (Laravel / PHP), Stellar Technologies", note: "Part-time, hybrid. Applications, APIs and dashboards." },
];

// Every case study, in portfolio order, for the "What have I personally built?" slider
const builtItems: ScrollerItem[] = caseStudies.map((project) => ({
	slug: project.slug,
	name: project.name,
	text: project.contribution,
	meta: [project.platform || getService(project.service)?.name, project.year].filter(Boolean).join(" · "),
	image: project.thumb?.src,
	art: project.thumb ? undefined : <ProjectArt slug={project.slug} />,
}));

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
							<h1>I’m Zeshan Saleem, a WordPress and Shopify developer.</h1>
							<p className="lead">
								I started working on WordPress websites in {profile.since}. Since then, my work has grown to include custom themes and plugins, Shopify storefronts and
								Laravel applications. I’m based in {profile.location} and work remotely with clients across the US and worldwide, with daily overlap during US business hours. My freelance setup keeps overhead low.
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
					<h2 id="hire-heading">What can I build for you?</h2>
					<div className="chapter-body">
						<p>
							Here are the four kinds of projects I build. See my recent <Link href={developerPages.wordpress.path}>WordPress website projects</Link> and <Link href={developerPages.shopify.path}>Shopify store development examples</Link>.
							{" "}Check <Link href="/pricing">starting rates and care plans</Link> before you send a brief.
						</p>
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

				<section className="chapter chapter-full" aria-labelledby="built-heading">
					<h2 id="built-heading">What have I personally built?</h2>
					<div className="chapter-body">
						<ProjectScroller items={builtItems} label="Projects I built" />
						<p>
							I’ve completed {profile.websitesDelivered} websites across my roles and client projects, including {profile.wordpressSites} WordPress sites and{" "}
							{profile.shopifyStores} Shopify stores. Browse the <Link href="/work#archive">website archive</Link> for more examples.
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
							Several of these roles run at the same time, so each one below is labeled with how I work it.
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
