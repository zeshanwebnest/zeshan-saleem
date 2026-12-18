import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { profile } from "@/lib/content";
import { footerServiceLinks } from "@/lib/service-navigation";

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
						<br />
						<a href={`mailto:${profile.additionalEmail}`} data-location="footer-additional">
							{profile.additionalEmail}
						</a>
					</p>
				</div>
				<nav aria-label="Services">
					<p className="footer-heading">Services</p>
					<ul>
						{footerServiceLinks.map((entry) => (
							<li key={entry.href}>
								<Link href={entry.href}>{entry.name}</Link>
							</li>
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
