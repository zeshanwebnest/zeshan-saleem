import Link from "next/link";
import BlogFilter from "@/components/BlogFilter";
import { PostItem } from "@/components/BlogParts";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/blocks";
import Image from "next/image";
import { blogCategories, blogImages, blogPosts } from "@/lib/blog-posts";
import { costGuides } from "@/lib/cost-guides";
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
					<h1>Guides for website owners</h1>
					<p className="lead">
						Practical advice from my client work on WordPress, Shopify and Laravel: choosing a platform, planning a redesign, and keeping a site fast and safe. If you’re budgeting for a new site, read the <Link href={costGuides.wordpress.path}>WordPress website cost guide</Link> or the <Link href={costGuides.shopify.path}>Shopify store cost guide</Link>.
					</p>
				</div>
			</header>

			<section className="section" style={{ paddingTop: 0, borderTop: 0 }} aria-labelledby="featured-heading">
				<div className="container">
					<article className="post-featured">
						{blogImages[featured.slug] && (
							<Link href={`/blog/${featured.slug}`} className="post-featured-image" tabIndex={-1} aria-hidden="true">
								<Image src={blogImages[featured.slug].src} alt="" width={1600} height={1000} priority sizes="(min-width: 1000px) 560px, 92vw" />
							</Link>
						)}
						<div>
						<span className="label">Start here · {featured.category}</span>
						<h2 id="featured-heading">
							<Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
						</h2>
						<p className="lead">{featured.description}</p>
						<p className="post-meta">
							<time dateTime={featured.date}>{featured.dateLabel}</time> · {featured.readMinutes} min read
						</p>
						</div>
					</article>
				</div>
			</section>

			<section className="section" id="articles" aria-labelledby="all-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="all-heading">All articles</h2>
						<p>{posts.length} guides</p>
					</div>
					<BlogFilter categories={blogCategories}>
						<ol className="post-list">
							{rest.map((post) => (
								<PostItem key={post.slug} post={post} />
							))}
						</ol>
					</BlogFilter>
				</div>
			</section>

			<section className="section">
				<div className="container">
					<CtaBand
						title="What are you looking to build?"
						text="If a guide describes your situation, send me a short brief and I'll reply with next steps."
						label="Discuss a project"
						location="blog-index"
					/>
				</div>
			</section>
		</>
	);
}
