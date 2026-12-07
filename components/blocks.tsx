import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import ResponsiveShot from "@/components/ResponsiveShot";
import { getCaseStudy, getService, profile, services, type CaseStudy } from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

/* ---------- JSON-LD ---------- */

export function JsonLd({ data }: { data: Record<string, unknown> }) {
	return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export const personSchema = {
	"@type": "Person",
	"@id": absoluteUrl("/#person"),
	name: profile.name,
	jobTitle: profile.role,
	url: absoluteUrl("/"),
	image: absoluteUrl(profile.photo),
	email: `mailto:${profile.email}`,
	address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
	sameAs: [profile.linkedin],
	alumniOf: { "@type": "CollegeOrUniversity", name: "The Islamia University of Bahawalpur" },
	knowsAbout: ["WordPress", "Shopify", "Laravel", "PHP", "WooCommerce", "JavaScript", "MySQL"],
};

/* ---------- Breadcrumbs ---------- */

export function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
	const trail = [{ name: "Home", href: "/" }, ...items];
	return (
		<nav className="breadcrumbs" aria-label="Breadcrumb">
			<ol>
				{trail.map((item, index) => (
					<li key={item.href}>
						{index === trail.length - 1 ? <span aria-current="page">{item.name}</span> : <Link href={item.href}>{item.name}</Link>}
					</li>
				))}
			</ol>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "BreadcrumbList",
					itemListElement: trail.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.name, item: absoluteUrl(item.href) })),
				}}
			/>
		</nav>
	);
}

/* ---------- Screenshot frame and designed cover ---------- */

/** Light browser chrome around a genuine screenshot, showing the site address. */
export function BrowserFrame({ domain, children, className = "" }: { domain: string; children: React.ReactNode; className?: string }) {
	return (
		<div className={`browser ${className}`}>
			<div className="browser-bar" aria-hidden="true">
				<span className="browser-dots">
					<i />
					<i />
					<i />
				</span>
				<span className="browser-url">{domain}</span>
			</div>
			<div className="browser-view">{children}</div>
		</div>
	);
}

/** Designed project cover, used where no approved screenshot exists yet. Not presented as a screenshot. */
export function ProjectCover({ project, large = false }: { project: CaseStudy; large?: boolean }) {
	return (
		<div className={`cover cover-${project.slug}${large ? " cover-large" : ""}`} role="img" aria-label={`${project.name} project cover`}>
			<div className="cover-top">
				<span>{project.platform}</span>
				<span>{project.year}</span>
			</div>
			<div>
				<p className="cover-name">{project.name}</p>
				<ul className="cover-chips">
					{project.cover.highlights.map((item) => (
						<li key={item}>{item}</li>
					))}
				</ul>
			</div>
			<p className="cover-domain">{project.cover.domain}</p>
		</div>
	);
}

/* ---------- Project card ---------- */

export function ProjectCard({ project, featured = false, headingLevel = "h3", priority = false }: { project: CaseStudy; featured?: boolean; headingLevel?: "h2" | "h3"; priority?: boolean }) {
	const Heading = headingLevel;
	const service = getService(project.service);
	const href = `/case-studies/${project.slug}`;
	return (
		<article className={`project-card${featured ? " is-featured" : ""}`}>
			<Link href={href} tabIndex={-1} aria-hidden="true" className="project-media">
				{project.thumb ? (
					<BrowserFrame domain={project.cover.domain}>
						{featured && project.hero ? (
							<ResponsiveShot wide={project.hero.src} narrow={project.thumb.src} alt="" sizes="(min-width: 1200px) 640px, (min-width: 900px) 54vw, 92vw" priority={priority} />
						) : (
							<Image src={project.thumb.src} alt="" sizes="(min-width: 1200px) 560px, (min-width: 900px) 46vw, 92vw" placeholder="blur" priority={priority} />
						)}
					</BrowserFrame>
				) : (
					<ProjectCover project={project} />
				)}
			</Link>
			<div className="project-card-body">
				<div className="project-meta">
					<span className="tag">{project.platform}</span>
					{project.year && <span>{project.year}</span>}
				</div>
				<Heading>
					<Link href={href}>{project.name}</Link>
				</Heading>
				<p className="project-summary">{project.cardSummary}</p>
				<div className="card-links">
					<Link href={href} className="text-link arrow">
						Read the case study<span className="visually-hidden">: {project.name}</span>
					</Link>
					{service && (
						<Link href={`/services/${service.slug}`} className="text-link quiet">
							{service.name}
						</Link>
					)}
					{project.liveUrl && (
						<a href={project.liveUrl} className="text-link quiet external" target="_blank" rel="noopener">
							View live store<span className="visually-hidden"> (opens in a new tab)</span>
						</a>
					)}
				</div>
			</div>
		</article>
	);
}

/* ---------- Service rows ---------- */

export function ServiceRows({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
	const Heading = headingLevel;
	return (
		<ol className="service-list">
			{services.map((service, index) => (
				<li key={service.slug} className="service-row">
					<span className="service-index" aria-hidden="true">
						0{index + 1}
					</span>
					<div>
						<Heading>
							<Link href={`/services/${service.slug}`}>{service.name}</Link>
						</Heading>
						<p>{service.summary}</p>
					</div>
					<div className="row-links">
						<Link href={`/services/${service.slug}`} className="text-link arrow">
							Service details<span className="visually-hidden">: {service.name}</span>
						</Link>
						<Link href={`/case-studies/${service.exampleSlug}`} className="text-link quiet">
							Example: {getCaseStudy(service.exampleSlug)?.name}
						</Link>
					</div>
				</li>
			))}
		</ol>
	);
}

/* ---------- CTA band ---------- */

export function CtaBand({ title, text, label, service, location }: { title: string; text: string; label: string; service?: string; location: string }) {
	const href = service ? `/contact?service=${service}` : "/contact";
	return (
		<div className="cta-band">
			<div>
				<h2>{title}</h2>
				<p>{text}</p>
			</div>
			<Link href={href} className="button button-light arrow" data-cta="contact" data-service={service} data-location={location}>
				{label}
			</Link>
		</div>
	);
}

/* ---------- Contact section (home and contact page) ---------- */

export function ContactSection({ location, id = "contact", headingLevel = "h2", defaultService }: { location: string; id?: string; headingLevel?: "h1" | "h2"; defaultService?: string }) {
	const Heading = headingLevel;
	return (
		<section id={id} className="section contact-section" aria-labelledby={`${id}-heading`}>
			<div className="container contact-grid">
				<div>
					<span className="eyebrow">Start a project</span>
					<Heading id={`${id}-heading`}>What would you like to build or improve?</Heading>
					<p className="lead">
						Tell me about your website, store or application. Three details are enough to start: your name, an email I can reply to, and a short brief.
					</p>
					<ul className="contact-details">
						<li>
							Email:{" "}
							<a href={`mailto:${profile.email}`} data-location={`${location}-details`}>
								{profile.email}
							</a>
						</li>
						<li>
							LinkedIn:{" "}
							<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
								zeshan-saleem-khiljee
							</a>
						</li>
						<li className="muted">Based in Lahore, Pakistan. Working with local and remote clients.</li>
					</ul>
				</div>
				<div className="form-card">
					<ContactForm location={location} headingId={`${id}-heading`} defaultService={defaultService} />
				</div>
			</div>
		</section>
	);
}
