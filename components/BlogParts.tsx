import Link from "next/link";
import type { EnrichedBlogPost } from "@/lib/blog-posts";

/** One article in a divided list: meta on the left, title and summary on the right. */
export function PostItem({ post, headingLevel = "h3" }: { post: EnrichedBlogPost; headingLevel?: "h2" | "h3" }) {
	const Heading = headingLevel;
	return (
		<li className="post-item" data-category={post.category}>
			<p className="post-meta">
				{post.category}
				<br />
				<time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read
			</p>
			<div>
				<Heading>
					<Link href={`/blog/${post.slug}`}>{post.title}</Link>
				</Heading>
				<p>{post.description}</p>
			</div>
		</li>
	);
}
