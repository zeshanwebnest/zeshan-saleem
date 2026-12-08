import Image from "next/image";
import Link from "next/link";
import { ContactSection, JsonLd, personSchema } from "@/components/blocks";
import { blogImages, blogPosts } from "@/lib/blog-posts";
import { caseStudies, companies, credentials, education, experience, getCaseStudy, getService, profile, serviceDirectory } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

export const metadata = pageMetadata({
	title: "Zeshan Saleem – Custom Websites, Shopify Stores & Web Apps, Lahore",
	description:
		"Zeshan Saleem, a software engineer in Lahore, builds WordPress websites, themes and plugins, custom Shopify stores and web applications for businesses and agencies.",
	path: "/",
});

// How a project runs, in the same words as the pricing page
const steps = [
	{ title: "Send a brief", text: "Tell me what you want to build or fix, and share your current site if you have one." },
	{ title: "Get a scoped reply", text: "I reply with questions or a quote based on the pages, features and integrations involved." },
	{ title: "Build and test", text: "I build the work and test it on desktop and phones before anything goes live." },
	{ title: "Launch and support", text: "After launch, fixes and further changes are handled as agreed in the quote." },
];

export default function Home() {
	const featured = caseStudies.filter((project) => project.featured);
	const others = caseStudies.filter((project) => !project.featured);
	// One guide per topic, so the three cards show different subjects and images
	const homepageGuides = ["custom-shopify-theme-vs-ready-made-theme", "wordpress-redesign-vs-rebuild-vs-migration", "how-to-test-a-website-before-launch"];
	const latestPosts = homepageGuides.map((slug) => blogPosts.find((post) => post.slug === slug)).filter((post) => post !== undefined);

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

			{/* Hero */}
			<section className="hero" aria-labelledby="hero-heading">
				<div className="container hero-grid">
					<div>
						<p className="eyebrow">Zeshan Saleem — Software engineer in Lahore</p>
						<h1 id="hero-heading">Custom websites, storefronts and web applications</h1>
						<p className="lead">
							I build WordPress websites, themes and plugins, develop custom Shopify stores, and create Laravel web applications for businesses and agency teams.
						</p>
						<div className="actions">
							<a href="#contact" className="button" data-cta="contact" data-location="hero">
								Discuss a project
							</a>
							<a href="#work" className="text-link">
								See my work
							</a>
						</div>
						<p className="proof">
							{profile.websitesDelivered} websites delivered since {profile.since}, including {profile.wordpressSites} on WordPress and {profile.shopifyStores} on
							Shopify.
						</p>
					</div>
					<figure className="hero-photo">
						<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} priority sizes="(min-width: 900px) 360px, 80vw" />
					</figure>
				</div>
				<div className="container">
					<p className="worked-with">
						<span>Worked with</span>
						{companies.join(" · ")}
					</p>
				</div>
			</section>

			{/* Selected work */}
			<section id="work" className="section" aria-labelledby="work-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="work-heading">Selected work</h2>
						<Link href="/work" className="text-link">
							All work
						</Link>
					</div>
					<div className="feature-list">
						{featured.map((project) => {
							const service = getService(project.service);
							const image = project.hero ?? project.thumb;
							return (
								<article key={project.slug} className="feature">
									<Link href={`/case-studies/${project.slug}`} className="feature-image" tabIndex={-1} aria-hidden="true">
										{image && <Image src={image.src} alt="" placeholder="blur" sizes="(min-width: 1000px) 640px, 92vw" />}
									</Link>
									<div className="feature-text">
										<p className="meta">{[project.platform || service?.name, project.year].filter(Boolean).join(" · ")}</p>
										<h3>
											<Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
										</h3>
										<p>{project.contribution}</p>
										<p className="feature-need">{project.need}</p>
										<div className="feature-links">
											<Link href={`/case-studies/${project.slug}`} className="text-link">
												Read the case study
											</Link>
											{project.liveUrl && (
												<a href={project.liveUrl} className="quiet-link" target="_blank" rel="noopener">
													{project.liveLabel} ↗<span className="visually-hidden"> (opens in a new tab)</span>
												</a>
											)}
										</div>
									</div>
								</article>
							);
						})}
					</div>
					<ul className="more-work">
						{others.map((project) => (
							<li key={project.slug}>
								<Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
								<span>{project.contribution}</span>
							</li>
						))}
					</ul>
				</div>
			</section>

			{/* Services */}
			<section id="services" className="section" aria-labelledby="services-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="services-heading">Services</h2>
						<Link href="/services" className="text-link">
							Which one do I need?
						</Link>
					</div>
					<ul className="service-list">
						{serviceDirectory.map((entry) => {
							const project = getCaseStudy(entry.project);
							return (
								<li key={entry.name}>
									<h3>
										<Link href={entry.href}>{entry.name}</Link>
									</h3>
									<p>{entry.description}</p>
									{project && (
										<p className="meta">
											Example: <Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
										</p>
									)}
								</li>
							);
						})}
					</ul>
				</div>
			</section>

			{/* How I work */}
			<section className="section" aria-labelledby="process-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="process-heading">How a project works</h2>
						<Link href="/pricing" className="text-link">
							Pricing and quotes
						</Link>
					</div>
					<ol className="steps">
						{steps.map((step, index) => (
							<li key={step.title}>
								<span className="step-number">{index + 1}</span>
								<h3>{step.title}</h3>
								<p>{step.text}</p>
							</li>
						))}
					</ol>
				</div>
			</section>

			{/* Experience and background */}
			<section id="experience" className="section" aria-labelledby="experience-heading">
				<div className="container two-col">
					<div>
						<div className="section-head">
							<h2 id="experience-heading">Experience</h2>
						</div>
						<ol className="role-list">
							{experience.map((role) => (
								<li key={role.id}>
									<span className="role-period">{role.period}</span>
									<div>
										<p className="role-title">
											{role.role}, <span>{role.company}</span>
										</p>
										{role.badges.length > 0 && <p className="meta">{role.badges.join(" · ")}</p>}
									</div>
								</li>
							))}
						</ol>
						<p className="note">
							Several roles overlap, so each is labelled with how I work it. The full chronology is in my{" "}
							<a href={profile.resumeUrl} target="_blank" rel="noopener">
								CV (PDF)
							</a>
							.
						</p>
					</div>
					<aside aria-labelledby="background-heading">
						<div className="section-head">
							<h2 id="background-heading">Background</h2>
						</div>
						<dl className="background-list">
							<div>
								<dt>{education.degree}</dt>
								<dd>
									{education.school}, {education.period}
								</dd>
							</div>
							{credentials
								.filter((item) => item.name !== education.degree)
								.map((item) => (
									<div key={item.name}>
										<dt>{item.name}</dt>
										<dd>
											{item.issuer} · {item.date}
										</dd>
									</div>
								))}
						</dl>
						<Link href="/about" className="text-link">
							More about my background
						</Link>
					</aside>
				</div>
			</section>

			{/* Guides */}
			<section className="section" aria-labelledby="guides-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="guides-heading">From the blog</h2>
						<Link href="/blog" className="text-link">
							All articles
						</Link>
					</div>
					<ul className="post-cards">
						{latestPosts.map((post) => {
							const image = blogImages[post.slug];
							return (
								<li key={post.slug} className="post-card">
									{image && (
										<div className="post-card-image">
											<Image src={image.src} alt="" width={1600} height={1000} sizes="(min-width: 900px) 360px, 92vw" />
										</div>
									)}
									<p className="meta">
										{post.category} · {post.readMinutes} min read
									</p>
									<h3>
										<Link href={`/blog/${post.slug}`}>{post.title}</Link>
									</h3>
								</li>
							);
						})}
					</ul>
				</div>
			</section>

			<ContactSection location="home" />
		</>
	);
}
