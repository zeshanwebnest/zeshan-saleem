import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { profile, serviceDirectory, supportServices } from "@/lib/content";
import { developerPages } from "@/lib/developer-pages";

export default function SiteFooter() {
	return (
		<footer className="site-footer">
			<div className="container footer-grid">
				<div>
					<p className="footer-brand">
						<BrandMark size={26} />
						Zeshan Saleem
					</p>
					<p>
						Building websites since {profile.since}. Daily overlap with US business hours.
					</p>
					<p>
						<a href={`mailto:${profile.email}`} data-location="footer">
							{profile.email}
						</a>
					</p>
				</div>
				<nav aria-label="Services">
					<p className="footer-heading">Services</p>
					<ul>
						{serviceDirectory.map((entry) => (
							<li key={entry.name}>
								<Link href={entry.href}>{entry.name}</Link>
							</li>
						))}
						{Object.values(developerPages).map((page) => (
							<li key={page.path}><Link href={page.path}>{page.service.name}</Link></li>
						))}
						{supportServices.map((service) => (
							<li key={service.slug}><Link href={`/services/${service.slug}`}>{service.name}</Link></li>
						))}
					</ul>
				</nav>
				<nav aria-label="Site">
					<p className="footer-heading">Site</p>
					<ul>
						<li><Link href="/work">Work</Link></li>
						<li><Link href="/case-studies">Case studies</Link></li>
						<li><Link href="/about">About</Link></li>
						<li><Link href="/pricing">Pricing</Link></li>
						<li><Link href="/blog">Blog</Link></li>
						<li><Link href="/contact">Contact</Link></li>
					</ul>
				</nav>
				<nav aria-label="Profiles">
					<p className="footer-heading">Elsewhere</p>
					<ul>
						<li>
							<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
								LinkedIn
							</a>
						</li>
						<li>
							<a href={profile.resumeUrl} target="_blank" rel="noopener">
								résumé (PDF)
							</a>
						</li>
					</ul>
				</nav>
			</div>
			<div className="container footer-base">
				<p>© {new Date().getFullYear()} Zeshan Saleem</p>
			</div>
		</footer>
	);
}
