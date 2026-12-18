import Image from "next/image";
import Link from "next/link";
import { ContactSection, JsonLd, personSchema } from "@/components/blocks";
import ExperienceTabs from "@/components/home/ExperienceTabs";
import { ProjectArt } from "@/components/ProjectArt";
import WorkShowcase, { type ShowcaseProject } from "@/components/home/WorkShowcase";
import { blogImages, blogPosts } from "@/lib/blog-posts";
import { caseStudies, companies, credentials, education, experience, getCaseStudy, getService, pricing, profile, serviceAreas, serviceDirectory, services, skillGroups } from "@/lib/content";
import { developerPages } from "@/lib/developer-pages";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteName } from "@/lib/site";

export const metadata = pageMetadata({
	title: "WordPress, Shopify & Laravel Developer | Zeshan Saleem",
	description:
		`Remote WordPress, Shopify, and Laravel developer for US clients and teams worldwide. Building sites, stores, and apps since ${profile.since}, with ${profile.websitesDelivered} websites completed.`,
	path: "/",
});

const heroTools = ["WordPress", "Shopify", "Laravel", "PHP", "JavaScript", "MySQL"];

// Static figures from the résumé (December 2026). Deliberately not animated.
const stats = [
	{ value: 2026 - profile.since, label: "Years building websites", note: `since ${profile.since}` },
	{ value: profile.websitesDelivered, label: "Websites completed", note: "across all roles" },
	{ value: profile.wordpressSites, label: "WordPress sites", note: `of ${profile.websitesDelivered} total` },
	{ value: profile.shopifyStores, label: "Shopify stores", note: `of ${profile.websitesDelivered} total` },
];

const categoryOf = (slug: string) => {
	const project = getCaseStudy(slug)!;
	return project.platform || "Custom website";
};

export default function Home() {
	const showcase: ShowcaseProject[] = caseStudies.map((project) => ({
		slug: project.slug,
		name: project.name,
		category: categoryOf(project.slug),
		summary: project.contribution,
		image: project.hero ? { src: project.hero.src, alt: project.hero.alt } : undefined,
		art: project.hero ? undefined : <ProjectArt slug={project.slug} />,
		domain: project.domain,
		live: Boolean(project.liveUrl),
		liveUrl: project.liveUrl,
		// The same four rows for every project, so each slide has the same shape
		rows: [
			{ label: "Client", value: project.name },
			{ label: "My role", value: project.roleShort },
			{ label: "Type", value: categoryOf(project.slug) },
			{ label: "Service", value: getService(project.service)?.name ?? "" },
		],
	}));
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
						{
							"@type": "ProfessionalService",
							"@id": absoluteUrl("/#service"),
							name: "Zeshan Saleem, web development",
							url: absoluteUrl("/"),
							image: absoluteUrl(profile.photo),
							founder: { "@id": absoluteUrl("/#person") },
							sameAs: personSchema.sameAs,
							address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
							areaServed: serviceAreas,
							priceRange: `$${pricing.rates.wordpressWebsite.amount}+`,
							serviceType: ["WordPress development", "Shopify development", "Laravel development", "Custom website development"],
							hasOfferCatalog: {
								"@type": "OfferCatalog",
								name: "Web development services",
								itemListElement: services.map((item) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: item.name, url: absoluteUrl(`/services/${item.slug}`) } })),
							},
						},
					],
				}}
			/>

			<div className="container panels">
				{/* Hero */}
				<section className="panel hero-panel" aria-labelledby="hero-heading">
					<figure className="hero-photo">
						<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} priority sizes="(min-width: 960px) 340px, 70vw" />
					</figure>
					<div className="hero-copy">
						<span className="status">
							<span className="status-dot" aria-hidden="true" />
							Open to new projects
						</span>
						<p className="hero-name">Zeshan Saleem · Freelance web developer</p>
						<h1 id="hero-heading">
							WordPress, Shopify &amp; <span className="accent">Laravel</span> development services for businesses
						</h1>
						<p className="lead">
							I build <strong><Link href={developerPages.wordpress.path}>WordPress websites, themes, and plugins</Link></strong>, <strong><Link href={developerPages.shopify.path}>custom Shopify stores</Link></strong>, and <strong>Laravel web apps</strong> for US businesses and clients worldwide. I work remotely with daily overlap during US business hours.
						</p>
						<ul className="chips chips-lg" aria-label="Main tools">
							{heroTools.map((tool) => (
								<li key={tool}>{tool}</li>
							))}
						</ul>
						<div className="actions">
							<a href="#contact" className="button" data-cta="contact" data-location="hero">
								Discuss a project
							</a>
							<a href={profile.resumeUrl} className="link-quiet" target="_blank" rel="noopener">
								↓ Download my résumé
							</a>
						</div>
					</div>
				</section>

				{/* Stats */}
				<section className="panel stats-panel" aria-label="Experience in numbers">
					<dl className="stats">
						{stats.map((stat) => (
							<div key={stat.label}>
								<dt>{stat.label}</dt>
								<dd className="stat-value">{stat.value}</dd>
								<dd className="stat-note">{stat.note}</dd>
							</div>
						))}
					</dl>
					<p className="stats-source">Figures from my résumé, December 2026.</p>
				</section>

				{/* Companies */}
				<section className="panel" aria-labelledby="companies-heading">
					<span className="kicker">Cooperation</span>
					<h2 id="companies-heading">
						Companies and clients <span className="dim">I’ve worked with</span>
					</h2>
					<ul className="company-list">
						{companies.map((company) => (
							<li key={company}>{company}</li>
						))}
					</ul>
					<p className="panel-foot">
						Email: <a href={`mailto:${profile.email}`} data-location="home-companies">{profile.email}</a>
					</p>
				</section>

				{/* Services */}
				<section id="services" className="panel" aria-labelledby="services-heading">
					<div className="panel-head center">
						<span className="kicker">Services</span>
						<h2 id="services-heading">
							WordPress, Shopify and Laravel <span className="dim">development services</span>
						</h2>
					</div>
					<ul className="service-grid">
						{serviceDirectory.map((entry, index) => {
							const project = getCaseStudy(entry.project);
							return (
								<li key={entry.name} className="service-card">
									<span className="service-num" aria-hidden="true">
										{String(index + 1).padStart(2, "0")}
									</span>
									<h3>
										<Link href={entry.href}>{entry.name}</Link>
									</h3>
									<p>{entry.description}</p>
									{project && (
										<p className="service-related">
											Related work: <Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
										</p>
									)}
								</li>
							);
						})}
					</ul>
					<div className="panel-cta">
						<p>
							See my rates and recent work as a <Link href={developerPages.wordpress.path}>WordPress developer</Link> or <Link href={developerPages.shopify.path}>Shopify developer</Link>.
						</p>
						<p className="small">
							<Link href="/pricing">Transparent USD pricing — websites from ${pricing.rates.wordpressWebsite.amount}, care plans from ${pricing.care.tiers.basic.monthly}/mo</Link>
						</p>
						<Link href="/services" className="button">
							Explore my services ↗
						</Link>
					</div>
				</section>

				{/* Experience */}
				<section id="experience" className="panel" aria-labelledby="experience-heading">
					<span className="kicker">Experience</span>
					<h2 id="experience-heading">
						Building websites <span className="dim">since {profile.since}</span>
					</h2>
					<p className="panel-intro">
						Several of these roles run at the same time, so each is labeled with how I work it. The full chronology is in my{" "}
						<a href={profile.resumeUrl} target="_blank" rel="noopener">
							résumé
						</a>
						.
					</p>
					<ExperienceTabs items={experience} degree={{ label: "BS degree (IUB)", start: "2020-10", end: "2024-06" }} />
				</section>

				{/* Education */}
				<section id="education" className="panel" aria-labelledby="education-heading">
					<span className="kicker">Background</span>
					<h2 id="education-heading">Education and credentials</h2>
					<ol className="edu-list">
						<li>
							<span className="edu-when">{education.period}</span>
							<div>
								<p className="edu-title">{education.degree}</p>
								<p className="edu-place">
									{education.school} · {education.detail}
								</p>
								<p className="edu-note">{education.project}</p>
							</div>
						</li>
						{credentials
							.filter((item) => item.name !== education.degree)
							.map((item) => (
								<li key={item.name}>
									<span className="edu-when">{item.issuer}</span>
									<div>
										<p className="edu-title">{item.name}</p>
										<p className="edu-place">{item.date}</p>
									</div>
								</li>
							))}
					</ol>
				</section>

				{/* Recent work */}
				<section id="work" className="panel" aria-labelledby="work-heading">
					<div className="panel-head split">
						<div>
							<span className="kicker">Projects</span>
							<h2 id="work-heading">My recent work</h2>
						</div>
						<Link href="/work" className="link-quiet">
							View all work →
						</Link>
					</div>
					<WorkShowcase projects={showcase} />
				</section>

				{/* Skills */}
				<section id="skills" className="panel" aria-labelledby="skills-heading">
					<div className="panel-head center">
						<span className="kicker">Technologies</span>
						<h2 id="skills-heading">My skills</h2>
					</div>
					<div className="skills">
						{skillGroups.map((group) => (
							<div key={group.name} className="skill-group">
								<h3>{group.name}</h3>
								<ul className="chips">
									{group.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</div>
						))}
					</div>
				</section>

				{/* Guides */}
				<section className="panel" aria-labelledby="guides-heading">
					<div className="panel-head split">
						<div>
							<span className="kicker">Blog</span>
							<h2 id="guides-heading">
								Guides <span className="dim">for website owners</span>
							</h2>
						</div>
						<Link href="/blog" className="link-quiet">
							All articles →
						</Link>
					</div>
					<ul className="guide-grid">
						{latestPosts.map((post) => (
							<li key={post.slug} className="guide-card">
								{blogImages[post.slug] && (
									<div className="guide-image">
										<Image src={blogImages[post.slug].src} alt="" width={1600} height={1000} sizes="(min-width: 860px) 340px, 92vw" />
									</div>
								)}
								<p className="guide-meta">
									{post.category} · {post.readMinutes} min read
								</p>
								<h3>
									<Link href={`/blog/${post.slug}`}>{post.title}</Link>
								</h3>
								<p>{post.description}</p>
							</li>
						))}
					</ul>
				</section>

				{/* Contact */}
				<ContactSection location="home" className="panel contact-panel" />
			</div>
		</>
	);
}
