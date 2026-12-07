import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs, CtaBand, JsonLd, personSchema } from "@/components/blocks";
import { credentials, currentRoles, education, languages, previousRoles, profile, skillGroups, type Role } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "About Zeshan Saleem, Software Engineer in Lahore",
	description:
		"Zeshan Saleem is a software engineer in Lahore with a BS in Software Engineering from IUB, working on WordPress, Shopify and Laravel client projects since 2021.",
	path: "/about",
	type: "profile",
});

function Roles({ roles }: { roles: Role[] }) {
	return (
		<ol className="timeline">
			{roles.map((role) => (
				<li key={`${role.company}-${role.role}`}>
					<div className="when">
						{role.period}
						<br />
						{role.arrangement}
					</div>
					<div>
						<h3>
							{role.role}, {role.company}
						</h3>
						<p>{role.summary}</p>
					</div>
				</li>
			))}
		</ol>
	);
}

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
						worksFor: { "@type": "Organization", name: "Sxopehit", url: "https://sxopehit.com" },
						hasCredential: credentials
							.filter((item) => item.name !== education.degree)
							.map((item) => ({ "@type": "EducationalOccupationalCredential", name: item.name, recognizedBy: { "@type": "Organization", name: item.issuer } })),
					},
				}}
			/>
			<header className="page-header">
				<div className="container split split-wide">
					<div>
						<Breadcrumbs items={[{ name: "About", href: "/about" }]} />
						<h1>About Zeshan Saleem</h1>
						<div className="measure">
							<p className="lead">
								I'm Zeshan, a software engineer based in Lahore. I've worked on client websites since {profile.since}, from maintaining WordPress platforms to
								building Shopify storefronts and Laravel applications.
							</p>
							<p>
								I hold a BS in Software Engineering from The Islamia University of Bahawalpur. My main role is Web Software Engineer at Sxopehit, alongside
								part-time and remote work for clients in Pakistan and abroad. Across these roles I have delivered {profile.websitesDelivered} live websites, including{" "}
								{profile.wordpressSites} WordPress sites and {profile.shopifyStores} Shopify stores.
							</p>
						</div>
						<div className="actions" style={{ marginTop: 24 }}>
							<Link href="/contact" className="button button-primary" data-cta="contact" data-location="about-top">
								Discuss a project
							</Link>
							<a href={profile.resumeUrl} className="text-link" target="_blank" rel="noopener">
								Download CV (PDF)
							</a>
							<a href={profile.linkedin} className="text-link external" target="_blank" rel="noopener noreferrer">
								LinkedIn<span className="visually-hidden"> (opens in a new tab)</span>
							</a>
						</div>
					</div>
					<figure className="portrait">
						<Image src={profile.photo} alt="Zeshan Saleem" width={420} height={525} priority sizes="(min-width: 900px) 420px, 90vw" />
					</figure>
				</div>
			</header>

			<section className="section section-surface" aria-labelledby="credentials-heading">
				<div className="container split">
					<div>
						<h2 id="credentials-heading">Education and credentials</h2>
						<ul className="credential-list">
							{credentials.map((item) => (
								<li key={item.name}>
									<span>
										<span className="name">{item.name}</span>
										<br />
										<span className="muted">{item.issuer}</span>
									</span>
									<span className="detail">{item.date}</span>
								</li>
							))}
						</ul>
						<p className="muted" style={{ marginTop: 16 }}>
							{education.detail}. {education.project}
						</p>
					</div>
					<div>
						<h2>Skills</h2>
						{skillGroups.map((group) => (
							<div key={group.name}>
								<h4>{group.name}</h4>
								<ul className="pill-list">
									{group.items.map((item) => (
										<li key={item}>{item}</li>
									))}
								</ul>
							</div>
						))}
						<h4>Languages</h4>
						<p className="muted">{languages.join(" · ")}</p>
					</div>
				</div>
			</section>

			<section className="section" aria-labelledby="experience-heading">
				<div className="container">
					<h2 id="experience-heading">Experience</h2>
					<p className="muted measure">Some roles run at the same time; each is labelled with how it is worked (main role, part-time, hybrid or remote).</p>
					<h3 style={{ marginTop: 40 }}>Current roles</h3>
					<Roles roles={currentRoles} />
					<h3 style={{ marginTop: 48 }}>Previous roles</h3>
					<Roles roles={previousRoles} />
				</div>
			</section>

			<section className="section-tight">
				<div className="container">
					<CtaBand
						title="Have a website or application in mind?"
						text="Send a short brief and I'll reply with questions or next steps."
						label="Discuss my project"
						location="about-bottom"
					/>
				</div>
			</section>
		</>
	);
}
