import Link from "next/link";
import type { EnrichedBlogPost } from "@/lib/blog-posts";

const tone: Record<EnrichedBlogPost["category"], string> = {
	Shopify: "",
	WordPress: " cover-tone-sage",
	Laravel: " cover-tone-ink",
	"Website care": " cover-tone-sage",
};

/** Designed article cover in the site palette. Decorative: the title is repeated as a real heading next to it. */
export function BlogCover({ post, titleOverride }: { post: EnrichedBlogPost; titleOverride?: string }) {
	return (
		<div className={`cover${tone[post.category]}`} aria-hidden="true">
			<div className="cover-top">
				<span>{post.category}</span>
				<span>{post.readMinutes} min read</span>
			</div>
			<p className="cover-name">{titleOverride ?? post.title.split(":")[0]}</p>
		</div>
	);
}

export function PostCard({ post, headingLevel = "h3" }: { post: EnrichedBlogPost; headingLevel?: "h2" | "h3" }) {
	const Heading = headingLevel;
	return (
		<article className="post-card" data-category={post.category}>
			<BlogCover post={post} />
			<div className="post-card-body">
				<Heading>
					<Link href={`/blog/${post.slug}`}>{post.title}</Link>
				</Heading>
				<p>{post.description}</p>
				<p className="post-meta">
					{post.category} · <time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read
				</p>
			</div>
		</article>
	);
}
