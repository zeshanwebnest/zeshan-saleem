import Link from "next/link";
import { Breadcrumbs, ContactSection, JsonLd } from "@/components/blocks";
import { absoluteUrl } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Contact Zeshan Saleem: Get a Website Project Quote",
	description:
		"Send Zeshan Saleem a short brief about your WordPress site, Shopify store or Laravel app to get a quote. A name, reply email and brief are all that is needed.",
	path: "/contact",
});

export default function ContactPage() {
	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "ContactPage",
					name: "Contact Zeshan Saleem",
					url: absoluteUrl("/contact"),
					about: { "@id": absoluteUrl("/#service") },
					mainEntity: { "@id": absoluteUrl("/#person") },
				}}
			/>
			<div className="container" style={{ paddingTop: 32 }}>
				<Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
			</div>
			{/* The service is prefilled from ?service= in the browser, so this page stays static */}
			<ContactSection location="contact" id="inquiry" headingLevel="h1" />
			<section className="section" aria-labelledby="include-heading">
				<div className="container">
					<div className="chapter">
						<h2 id="include-heading">What to include in your brief</h2>
						<div className="chapter-body">
							<p>
								I am a web developer based in Lahore, Pakistan, working with clients worldwide on WordPress websites, themes and plugins, Shopify storefronts and Laravel web applications.
								A short brief is enough to start, and the more specific it is the more useful my first reply will be.
							</p>
							<ul className="divided-list">
								<li>Your current website or store URL, if you have one.</li>
								<li>What you want to build, fix or improve, and who it is for.</li>
								<li>Pages, features or integrations that must be included.</li>
								<li>Your deadline, if there is one.</li>
							</ul>
							<p>
								Not sure which service you need? Read the <Link href="/services">services overview</Link>, browse <Link href="/case-studies">case studies</Link> or see <Link href="/pricing">how quotes work</Link>.
							</p>
						</div>
					</div>
				</div>
			</section>
		</>
	);
}
