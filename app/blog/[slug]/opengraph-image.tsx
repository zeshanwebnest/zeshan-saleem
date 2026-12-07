import { blogPosts } from "@/lib/blog-posts";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Article by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
	return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const post = blogPosts.find((item) => item.slug === slug);
	return renderOgImage({ title: post?.title ?? "Zeshan Saleem", kicker: "Zeshan Saleem · Blog" });
}
