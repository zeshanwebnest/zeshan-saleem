import ServicePageTemplate from "@/components/ServicePageTemplate";
import { developerPages } from "@/lib/developer-pages";
import { pageMetadata } from "@/lib/seo";

const page = developerPages.shopify;

export const metadata = pageMetadata({
	title: page.service.seoTitle,
	description: page.service.seoDescription,
	path: page.path,
});

export default function ShopifyDeveloperPage() {
	return <ServicePageTemplate {...page} />;
}
