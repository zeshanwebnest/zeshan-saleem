import Image from "next/image";
import Link from "next/link";
import { ContactSection, JsonLd, personSchema, ProjectRows, ServiceDirectory } from "@/components/blocks";
import { featuredProjects, getCaseStudy, profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Zeshan Saleem – Custom Websites, Shopify Stores & Web Apps, Lahore",
	description:
		"Zeshan Saleem, a software engineer in Lahore, builds WordPress websites, themes and plugins, custom Shopify stores and web applications for businesses and agencies.",
	path: "/",
});

export default function Home() {
	const evoptix = getCaseStudy("evoptix")!;
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@graph": [
						{ "@type": "WebSite", "@id": absoluteUrl("/#website"), url: absoluteUrl("/"), name: siteName, publisher: { "@id": absoluteUrl("/#person") } },
						personSchema,
					],
				}}
			/>

			{/* 1. Hero: headline left, portrait right; on phones the CTA comes before the portrait */}
			<section className="hero" aria-labelledby="hero-heading">
				<div className="container hero-grid">
					<div>
						<span className="hero-name">Zeshan Saleem · Software Engineer in Lahore</span>
						<h1 id="hero-heading">Custom websites, storefronts and web applications</h1>
						<p className="lead">
							I build WordPress websites, themes and plugins, develop custom Shopify stores, and create web applications for businesses and agency teams.
						</p>
						<div className="actions">
							<a href="#contact" className="button button-primary" data-cta="contact" data-location="hero">
								Discuss a project
							</a>
							<a href="#work" className="text-link arrow">
								View selected work
							</a>
						</div>
					</div>
					<figure className="hero-portrait">
						<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} priority sizes="(min-width: 1100px) 320px, (min-width: 768px) 280px, 360px" />
					</figure>
				</div>
			</section>

			{/* 2. Selected work: compact project index */}
			<section id="work" className="section" aria-labelledby="work-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="work-heading">Selected work</h2>
					</div>
					<div className="work-index">
						<figure className="work-feature">
							<Link href="/case-studies/evoptix" tabIndex={-1} aria-hidden="true">
								<Image src={evoptix.thumb!.src} alt="" placeholder="blur" sizes="(min-width: 1260px) 560px, 46vw" />
							</Link>
							<figcaption>EVoptix homepage: charger categories and product filters beside the catalogue.</figcaption>
						</figure>
						<div>
							<ProjectRows projects={featuredProjects} leadSlug="evoptix" />
							<p className="work-all">
								<Link href="/work" className="text-link arrow">
									View all work
								</Link>
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* 3. Services directory */}
			<section className="section" aria-labelledby="services-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="services-heading">Services</h2>
						<p>
							<Link href="/services">How to choose the right one</Link>
						</p>
					</div>
					<ServiceDirectory />
				</div>
			</section>

			{/* 4. About preview */}
			<section className="section" aria-labelledby="about-heading">
				<div className="container about-preview">
					<h2 id="about-heading">About</h2>
					<div>
						<p className="lead">
							I started working on WordPress websites in {profile.since}. Since then my work has grown to include custom themes and plugins, Shopify storefronts and
							Laravel applications. Some clients bring me a single website to build; with Autofocuss Marketing I've worked across multiple websites as part of an
							ongoing agency relationship.
						</p>
						<Link href="/about" className="text-link arrow">
							More about my background
						</Link>
					</div>
				</div>
			</section>

			{/* 5. Inquiry */}
			<ContactSection location="home" />
		</>
	);
}
