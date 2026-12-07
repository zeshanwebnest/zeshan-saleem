import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
	title: { absolute: "Page not found – Zeshan Saleem" },
	robots: { index: false },
};

export default function NotFound() {
	return (
		<section className="section">
			<div className="container measure">
				<h1>This page could not be found</h1>
				<p className="lead">It may have moved when the site was redesigned. These pages are a good place to continue:</p>
				<ul className="plain-list">
					<li>
						<Link href="/work">Selected work</Link>
					</li>
					<li>
						<Link href="/services">Services</Link>
					</li>
					<li>
						<Link href="/blog">Blog</Link>
					</li>
					<li>
						<Link href="/contact">Discuss a project</Link>
					</li>
				</ul>
			</div>
		</section>
	);
}
