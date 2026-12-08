import Image from "next/image";
import Link from "next/link";
import { blogImages, type EnrichedBlogPost } from "@/lib/blog-posts";

/** One article in a divided list: meta on the left, title and summary on the right. */
export function PostItem({ post, headingLevel = "h3" }: { post: EnrichedBlogPost; headingLevel?: "h2" | "h3" }) {
	const Heading = headingLevel;
	const image = blogImages[post.slug];
	return (
		<li className="post-item" data-category={post.category}>
			{image && (
				<div className="post-item-image">
					<Image src={image.src} alt="" width={1600} height={1000} sizes="(min-width: 860px) 240px, 92vw" />
				</div>
			)}
			<div>
				<p className="post-meta">
					{post.category} · <time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read
				</p>
				<Heading>
					<Link href={`/blog/${post.slug}`}>{post.title}</Link>
				</Heading>
				<p>{post.description}</p>
			</div>
		</li>
	);
}
