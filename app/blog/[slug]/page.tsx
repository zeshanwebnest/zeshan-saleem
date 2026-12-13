import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticlePage from "@/components/ArticlePage";
import { blogPosts, blogSeoTitles } from "@/lib/blog-posts";
import { profile } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
	return blogPosts.map((post) => ({ slug: post.slug }));
}

const getPost = (slug: string) => blogPosts.find((item) => item.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const post = getPost((await params).slug);
	if (!post) return {};
	return {
		...pageMetadata({
			title: blogSeoTitles[post.slug] ?? post.title,
			description: post.description,
			path: `/blog/${post.slug}`,
			type: "article",
			publishedTime: post.date,
		}),
		keywords: post.keywords,
		authors: [{ name: profile.name, url: absoluteUrl("/about") }],
	};
}

export default async function BlogPostPage({ params }: Props) {
	const post = getPost((await params).slug);
	if (!post) notFound();
	return <ArticlePage post={post} path={`/blog/${post.slug}`} />;
}
