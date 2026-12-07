import Image from "next/image";
import Link from "next/link";
import ResponsiveShot from "@/components/ResponsiveShot";
import { BrowserFrame, ContactSection, JsonLd, personSchema, ProjectCard, ServiceRows } from "@/components/blocks";
import { caseStudies, credentials, getCaseStudy, profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Zeshan Saleem – WordPress & Shopify Developer in Lahore",
	description:
		"Zeshan Saleem builds WordPress websites, custom Shopify stores and Laravel applications. Software engineer in Lahore, building client websites since 2021.",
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

			<section className="hero" aria-labelledby="hero-heading">
				<div className="container hero-grid">
					<div className="hero-copy">
						<span className="eyebrow">Zeshan Saleem · Software Engineer in Lahore, Pakistan</span>
						<h1 id="hero-heading">
							WordPress websites and <em>custom Shopify stores.</em>
						</h1>
						<p className="lead">
							I'm Zeshan, a software engineer who has worked on client websites since {profile.since}. I build and redesign sites for businesses that need more
							control over their content, products and integrations, and build Laravel applications when a site needs more.
						</p>
						<div className="actions">
							<a href="#contact" className="button button-primary arrow" data-cta="contact" data-location="hero">
								Discuss my project
							</a>
							<Link href="/work" className="button button-secondary">
								View selected work
							</Link>
						</div>
						<dl className="stats" aria-label="Websites delivered, from my résumé">
							<div>
								<dt>Websites delivered</dt>
								<dd>{profile.websitesDelivered}</dd>
							</div>
							<div>
								<dt>WordPress sites</dt>
								<dd>{profile.wordpressSites}</dd>
							</div>
							<div>
								<dt>Shopify stores</dt>
								<dd>{profile.shopifyStores}</dd>
							</div>
							<div>
								<dt>Client work since</dt>
								<dd>{profile.since}</dd>
							</div>
						</dl>
					</div>
					<figure className="hero-media">
						<Link href="/case-studies/evoptix" aria-label="EVoptix case study">
							<BrowserFrame domain="evoptix.com">
								<ResponsiveShot
									wide={evoptix.hero!.src}
									narrow={evoptix.thumb!.src}
									alt={evoptix.hero!.alt}
									breakpoint={1024}
									priority
									sizes="(min-width: 1200px) 620px, (min-width: 1024px) 52vw, 92vw"
								/>
							</BrowserFrame>
						</Link>
						<figcaption>
							<span className="tag">Shopify</span> EVoptix: a storefront I built from scratch, with product filters on the homepage.
						</figcaption>
					</figure>
				</div>
			</section>

			<section className="section section-dark" aria-labelledby="work-heading">
				<div className="container">
					<div className="section-head">
						<div>
							<span className="eyebrow">Selected work</span>
							<h2 id="work-heading">Projects explained, not just listed</h2>
						</div>
						<p>What each client needed, what I built, and what visitors can see today.</p>
					</div>
					<div className="work-grid">
						{caseStudies.map((project, index) => (
							<ProjectCard key={project.slug} project={project} featured={index === 0} />
						))}
					</div>
					<p className="section-foot">
						<Link href="/work" className="text-link arrow">
							Browse all work, including the WordPress and Shopify archive
						</Link>
					</p>
				</div>
			</section>

			<section className="section" aria-labelledby="services-heading">
				<div className="container">
					<div className="section-head">
						<div>
							<span className="eyebrow">Services</span>
							<h2 id="services-heading">What I can build for you</h2>
						</div>
						<p>Three services, each with a page that explains the problems it solves and an example project.</p>
					</div>
					<ServiceRows />
				</div>
			</section>

			<section className="section section-surface" aria-labelledby="about-heading">
				<div className="container about-grid">
					<figure className="portrait">
						<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} sizes="(min-width: 900px) 360px, 80vw" />
					</figure>
					<div>
						<span className="eyebrow">About</span>
						<h2 id="about-heading">About Zeshan</h2>
						<p className="lead">
							I'm Zeshan, a software engineer based in Lahore. I've worked on client websites since {profile.since}, from maintaining WordPress platforms to
							building Shopify storefronts and Laravel applications.
						</p>
						<ul className="credential-cards">
							{credentials.map((item) => (
								<li key={item.name}>
									<span className="credential-name">{item.name}</span>
									<span className="credential-issuer">{item.issuer}</span>
									<span className="credential-date">{item.date}</span>
								</li>
							))}
						</ul>
						<Link href="/about" className="text-link arrow">
							Experience and credentials
						</Link>
					</div>
				</div>
			</section>

			<ContactSection location="home" />
		</>
	);
}
