import Link from "next/link";
import ResponsiveShot from "@/components/ResponsiveShot";
import { ContactSection, JsonLd, personSchema, ProjectCard, ServiceRows } from "@/components/blocks";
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
					<div>
						<span className="eyebrow">Zeshan Saleem · Software Engineer in Lahore, Pakistan</span>
						<h1 id="hero-heading">WordPress websites and custom Shopify stores.</h1>
						<p className="lead">
							I'm Zeshan, a software engineer who has worked on client websites since {profile.since}. I build and redesign sites for businesses that need more
							control over their content, products and integrations, and build Laravel applications when a site needs more.
						</p>
						<div className="actions">
							<a href="#contact" className="button button-primary" data-cta="contact" data-location="hero">
								Discuss my project
							</a>
							<Link href="/work" className="text-link arrow">
								View selected work
							</Link>
						</div>
						<p className="proof">
							<strong>{profile.websitesDelivered} websites delivered</strong>, including {profile.wordpressSites} WordPress sites and {profile.shopifyStores} Shopify stores.
						</p>
					</div>
					<figure className="shot">
						<Link href="/work/evoptix" aria-label="EVoptix case study">
							<ResponsiveShot
								wide={evoptix.hero!.src}
								narrow={evoptix.thumb!.src}
								alt={evoptix.hero!.alt}
								breakpoint={1024}
								priority
								sizes="(min-width: 1200px) 610px, (min-width: 1024px) 52vw, 92vw"
							/>
						</Link>
						<figcaption>
							EVoptix: a Shopify storefront I built from scratch, with product filters on the homepage.
						</figcaption>
					</figure>
				</div>
			</section>

			<section className="section section-surface" aria-labelledby="work-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="work-heading">Selected work</h2>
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
						<h2 id="services-heading">What I can build for you</h2>
						<p>Three services, each with a page that explains the problems it solves and an example project.</p>
					</div>
					<ServiceRows />
				</div>
			</section>

			<section className="section section-surface" aria-labelledby="about-heading">
				<div className="container split split-wide">
					<div>
						<h2 id="about-heading">About Zeshan</h2>
						<div className="measure">
							<p>
								I'm Zeshan, a software engineer based in Lahore. I've worked on client websites since {profile.since}, from maintaining WordPress platforms to
								building Shopify storefronts and Laravel applications.
							</p>
						</div>
						<Link href="/about" className="text-link arrow">
							Experience and credentials
						</Link>
					</div>
					<div>
						<h3>Education and credentials</h3>
						<ul className="credential-list">
							{credentials.map((item) => (
								<li key={item.name}>
									<span className="name">
										{item.name}
										<span className="muted" style={{ fontWeight: 400 }}>
											{" "}
											· {item.issuer}
										</span>
									</span>
									<span className="detail">{item.date}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<ContactSection location="home" />
		</>
	);
}
