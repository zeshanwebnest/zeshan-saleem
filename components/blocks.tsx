import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { hasProjectArt, ProjectArt } from "@/components/ProjectArt";
import { getCaseStudy, profile, getService, type CaseStudy, type LiveWebsiteProject } from "@/lib/content";
import type { ServiceCard } from "@/lib/service-navigation";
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
	email: [`mailto:${profile.email}`, `mailto:${profile.additionalEmail}`],
	address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
	sameAs: [
		profile.linkedin,
		"https://github.com/zeshanwebnest",
		"https://contra.com/zeshan_saleem_c3fvgokn",
		"https://profiles.wordpress.org/zeshansaleem/",
	],
	alumniOf: { "@type": "CollegeOrUniversity", name: "The Islamia University of Bahawalpur" },
	knowsAbout: ["WordPress", "WordPress theme development", "WordPress plugin development", "Shopify", "WooCommerce", "Laravel", "PHP", "MySQL", "GoHighLevel", "Technical SEO"],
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

/** Type-led cover for projects without an approved screenshot. Not presented as a screenshot. */
export function TypeCover({ project }: { project: Pick<CaseStudy, "name" | "domain"> & { platform?: string; year?: string } }) {
	return (
		<div className="type-cover" role="img" aria-label={`${project.name}: no screenshot available yet`}>
			<p className="cover-meta">{[project.platform, project.year].filter(Boolean).join(" · ")}</p>
			<p className="cover-title">{project.name}</p>
			<p className="cover-meta">{project.domain}</p>
		</div>
	);
}

const projectKind = (project: CaseStudy) => [project.platform, project.year].filter(Boolean).join(" · ") || getService(project.service)?.name;

/* ---------- Homepage project index ---------- */

/** Compact rows: name, one sentence about my contribution and a small thumbnail. */
export function ProjectRows({ projects, leadSlug }: { projects: CaseStudy[]; leadSlug?: string }) {
	return (
		<ol className="project-rows">
			{projects.map((project) => (
				<li key={project.slug} className={`project-row${project.slug === leadSlug ? " is-lead" : ""}`}>
					{project.thumb ? (
						<Image className="project-row-thumb" src={project.thumb.src} alt="" width={96} height={72} sizes="96px" />
					) : (
						<span className="project-row-thumb" aria-hidden="true" />
					)}
					<div>
						<h3>
							<Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
						</h3>
						<p>{project.contribution}</p>
						<span className="project-kind">{projectKind(project)}</span>
					</div>
				</li>
			))}
		</ol>
	);
}

/* ---------- Case list (work and case studies pages) ---------- */

export function CaseList({ projects, headingLevel = "h3" }: { projects: (CaseStudy | LiveWebsiteProject)[]; headingLevel?: "h2" | "h3" }) {
	const Heading = headingLevel;
	return (
		<ol className="case-list">
			{projects.map((project) => {
				const isWebsite = "kind" in project;
				const service = isWebsite ? undefined : getService(project.service);
				return (
					<li key={project.slug} className="case-item">
						{project.thumb ? (
							<Image src={project.thumb.src} alt={isWebsite ? project.thumb.alt : ""} sizes="(min-width: 760px) 300px, 92vw" placeholder="blur" />
						) : hasProjectArt(project.slug) ? (
							<div className="art-thumb">
								<ProjectArt slug={project.slug} />
							</div>
						) : (
							<TypeCover project={project} />
						)}
						<div>
							<p className="post-meta">{isWebsite ? [project.platform, project.market].filter(Boolean).join(" · ") : projectKind(project)}</p>
							<Heading>
								{isWebsite ? (
									<a href={project.liveUrl} target="_blank" rel="noopener">
										{project.name}<span aria-hidden="true"> ↗</span><span className="visually-hidden"> (opens in a new tab)</span>
									</a>
								) : (
									<Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
								)}
							</Heading>
							<p>{project.contribution}</p>
							<div className="case-links">
								{service && <Link href={`/services/${service.slug}`}>{service.name}</Link>}
								{isWebsite ? <span>{project.domain}</span> : project.liveUrl && (
									<a href={project.liveUrl} className="external" target="_blank" rel="noopener">
										{project.liveLabel}
										<span className="visually-hidden"> (opens in a new tab)</span>
									</a>
								)}
							</div>
						</div>
					</li>
				);
			})}
		</ol>
	);
}

/* ---------- Services directory ---------- */

export function ServiceDirectory({ entries }: { entries: readonly ServiceCard[] }) {
	return (
		<ul className="service-directory">
			{entries.map((entry) => {
				const project = entry.project ? getCaseStudy(entry.project) : undefined;
				return (
					<li key={entry.href} className="service-entry">
						<h3>
							<Link href={entry.href}>{entry.name}</Link>
						</h3>
						<p>{entry.description}</p>
						{project && (
							<p className="related">
								Related work: <Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
							</p>
						)}
					</li>
				);
			})}
		</ul>
	);
}

/* ---------- CTA strip ---------- */

export function CtaBand({ title, text, label, service, location }: { title: string; text: string; label: string; service?: string; location: string }) {
	const href = service ? `/contact?service=${service}` : "/contact";
	return (
		<div className="cta-strip">
			<div>
				<h2>{title}</h2>
				<p>{text}</p>
			</div>
			<Link href={href} className="button button-primary" data-cta="contact" data-service={service} data-location={location}>
				{label}
			</Link>
		</div>
	);
}

/* ---------- Contact section (home and contact page) ---------- */

export function ContactSection({
	location,
	id = "contact",
	headingLevel = "h2",
	defaultService,
	showAdditionalEmail = false,
	className = "section",
}: {
	location: string;
	id?: string;
	headingLevel?: "h1" | "h2";
	defaultService?: string;
	showAdditionalEmail?: boolean;
	/** "section" for a full-width band, or "panel ..." when it sits inside the homepage panels */
	className?: string;
}) {
	const Heading = headingLevel;
	const inPanel = className.includes("panel");
	return (
		<section id={id} className={className} aria-labelledby={`${id}-heading`}>
			<div className={inPanel ? "contact-grid" : "container contact-grid"}>
				<div>
					{inPanel && <span className="kicker">Contact</span>}
					<Heading id={`${id}-heading`}>What are you looking to build?</Heading>
					<p className="lead">Tell me about the website, store or application you have in mind. Your name, an email I can reply to and a short brief are enough to start.</p>
					<ul className="contact-details">
						<li>
							Email:{" "}
							<a href={`mailto:${profile.email}`} data-location={`${location}-details`}>
								{profile.email}
							</a>
							{showAdditionalEmail && (
								<>
									<br />
									<a href={`mailto:${profile.additionalEmail}`} data-location={`${location}-details-additional`}>
										{profile.additionalEmail}
									</a>
								</>
							)}
						</li>
						<li>
							LinkedIn:{" "}
							<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
								zeshan-saleem-khiljee
							</a>
						</li>
						<li>Available for US and worldwide projects.</li>
					</ul>
				</div>
				<div className="form-surface">
					<ContactForm location={location} headingId={`${id}-heading`} defaultService={defaultService} />
				</div>
			</div>
		</section>
	);
}

export function WorkingWithMe() {
	return (
		<section className="section" aria-labelledby="working-with-me-heading">
			<div className="container">
				<div className="chapter">
					<h2 id="working-with-me-heading">Working with me</h2>
					<div className="chapter-body">
						<ul className="divided-list">
							<li>My schedule overlaps with US business hours daily, from Eastern to Pacific time, for calls and updates.</li>
							<li>I reply within 24 hours on business days.</li>
							<li>You get a fixed quote before work starts and pay by milestone via PayPal or bank transfer.</li>
							<li>You own your website, domain, and code. I work on a staging site or preview so you can review changes before launch.</li>
							<li>A contract or NDA is available on request.</li>
						</ul>
					</div>
				</div>
			</div>
		</section>
	);
}
