import ArticlePage from "@/components/ArticlePage";
import { costGuides } from "@/lib/cost-guides";
import { pageMetadata } from "@/lib/seo";

const guide = costGuides.shopify;

export const metadata = pageMetadata({
	title: guide.seoTitle,
	description: guide.description,
	path: guide.path,
	type: "article",
	publishedTime: guide.date,
});

export default function ShopifyStoreCostPage() {
	return <ArticlePage post={guide} path={guide.path} articleType="Article" relatedSlugs={guide.relatedSlugs} />;
}
