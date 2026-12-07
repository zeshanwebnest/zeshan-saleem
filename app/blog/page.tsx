import Link from "next/link";
import BlogFilter from "@/components/BlogFilter";
import { BlogCover, PostCard } from "@/components/BlogParts";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/blocks";
import { blogCategories, blogPosts } from "@/lib/blog-posts";
import { pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";

export const metadata = pageMetadata({
	title: "WordPress, Shopify & Laravel Guides – Zeshan Saleem's Blog",
	description:
		"Practical guides for website owners: WordPress redesigns, custom Shopify themes and filters, Laravel dashboards, maintenance, hosting and pre-launch testing.",
	path: "/blog",
});

export default function BlogPage() {
	const posts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
	const featured = posts.find((post) => post.slug === "custom-shopify-theme-vs-ready-made-theme") ?? posts[0];
	const rest = posts.filter((post) => post.slug !== featured.slug);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "Blog",
					name: "Zeshan Saleem's blog",
					url: absoluteUrl("/blog"),
					author: { "@id": absoluteUrl("/#person") },
					blogPost: posts.map((post) => ({ "@type": "BlogPosting", headline: post.title, url: absoluteUrl(`/blog/${post.slug}`), datePublished: post.date })),
				}}
			/>
			<header className="page-header">
				<div className="container">
					<Breadcrumbs items={[{ name: "Blog", href: "/blog" }]} />
					<span className="eyebrow">Blog</span>
					<h1>
						Guides for <em>website owners</em>
					</h1>
					<p className="lead">
						Practical advice from my client work on WordPress, Shopify and Laravel: choosing a platform, planning a redesign, and keeping a site fast and safe.
					</p>
				</div>
			</header>

			<section className="section-tight" style={{ paddingTop: 0 }} aria-labelledby="featured-heading">
				<div className="container">
					<article className="post-featured">
						<Link href={`/blog/${featured.slug}`} tabIndex={-1} aria-hidden="true" style={{ textDecoration: "none" }}>
							<BlogCover post={featured} />
						</Link>
						<div>
							<span className="eyebrow">Featured guide</span>
							<h2 id="featured-heading">
								<Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
							</h2>
							<p className="lead">{featured.description}</p>
							<p className="post-meta">
								{featured.category} · <time dateTime={featured.date}>{featured.dateLabel}</time> · {featured.readMinutes} min read
							</p>
							<Link href={`/blog/${featured.slug}`} className="button button-primary arrow">
								Read the guide
							</Link>
						</div>
					</article>
				</div>
			</section>

			<section className="section-tight" id="articles" aria-labelledby="all-heading">
				<div className="container">
					<div className="section-head" style={{ marginBottom: 24 }}>
						<h2 id="all-heading">All articles</h2>
						<p>{posts.length} guides, filter by topic.</p>
					</div>
					<BlogFilter categories={blogCategories}>
						<div className="post-grid">
							{rest.map((post) => (
								<PostCard key={post.slug} post={post} />
							))}
						</div>
					</BlogFilter>
				</div>
			</section>

			<section className="section-tight">
				<div className="container">
					<CtaBand
						title="Rather have it done for you?"
						text="If a guide describes your situation, send me a short brief and I'll reply with next steps."
						label="Discuss my project"
						location="blog-index"
					/>
				</div>
			</section>
		</>
	);
}
