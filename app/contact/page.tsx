import { Breadcrumbs, ContactSection } from "@/components/blocks";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "Contact Zeshan Saleem – Website Project Quote",
	description:
		"Send Zeshan Saleem a short brief about your WordPress site, Shopify store or Laravel application. Your name, reply email and a brief are all I need.",
	path: "/contact",
});

export default function ContactPage() {
	return (
		<>
			<div className="container" style={{ paddingTop: 32 }}>
				<Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
			</div>
			{/* The service is prefilled from ?service= in the browser, so this page stays static */}
			<ContactSection location="contact" id="inquiry" headingLevel="h1" />
		</>
	);
}
