import Link from "next/link";
import { Breadcrumbs } from "@/components/blocks";
import { blogPosts } from "@/lib/blog-posts";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
	title: "WordPress & Shopify Guides – Zeshan Saleem's Blog",
	description:
		"Practical guides on choosing between WordPress and Shopify, custom Shopify themes, website maintenance, domains and hosting, and testing a site before launch.",
	path: "/blog",
});

export default function BlogPage() {
	const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date));
	return (
		<>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
					<h1>Guides for website owners</h1>
					<p className="lead">Practical advice on choosing a platform, and on building, maintaining and launching websites.</p>
				</div>
			</header>
			<section className="section-tight" style={{ paddingTop: 0 }}>
				<div className="container">
					<ul className="post-list measure" style={{ maxWidth: 820 }}>
						{posts.map((post) => (
							<li key={post.slug}>
								<p className="post-meta">
									<time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read
								</p>
								<h2>
									<Link href={`/blog/${post.slug}`}>{post.title}</Link>
								</h2>
								<p className="muted mb-0">{post.description}</p>
							</li>
						))}
					</ul>
				</div>
			</section>
		</>
	);
}
