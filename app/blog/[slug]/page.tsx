import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/blocks";
import { blogPosts } from "@/lib/blog-posts";
import { getService } from "@/lib/content";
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
		...pageMetadata({ title: post.title.length > 55 ? post.title : `${post.title} | Zeshan Saleem`, description: post.description, path: `/blog/${post.slug}`, type: "article", publishedTime: post.date }),
		keywords: post.keywords,
	};
}

export default async function BlogPostPage({ params }: Props) {
	const post = getPost((await params).slug);
	if (!post) notFound();
	const service = post.service ? getService(post.service) : undefined;

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@type": "BlogPosting",
					headline: post.title,
					description: post.description,
					datePublished: post.date,
					url: absoluteUrl(`/blog/${post.slug}`),
					mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
					author: { "@id": absoluteUrl("/#person"), "@type": "Person", name: "Zeshan Saleem", url: absoluteUrl("/about") },
				}}
			/>
			<article>
				<header className="page-header">
					<div className="container">
						<Breadcrumbs
							items={[
								{ name: "Blog", href: "/blog" },
								{ name: post.title, href: `/blog/${post.slug}` },
							]}
						/>
						<h1 className="measure" style={{ fontSize: "clamp(2.25rem, 1.6rem + 3vw, 3.75rem)" }}>
							{post.title}
						</h1>
						<p className="post-meta">
							<time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read · By <Link href="/about">Zeshan Saleem</Link>
						</p>
					</div>
				</header>
				<div className="container prose" style={{ paddingBottom: 48 }}>
					<p className="lead">{post.intro}</p>
					{post.sections.map((section) => (
						<section key={section.heading}>
							<h2>{section.heading}</h2>
							{section.paragraphs.map((paragraph) => (
								<p key={paragraph}>{paragraph}</p>
							))}
						</section>
					))}
				</div>
			</article>
			<section className="section-tight">
				<div className="container">
					{service ? (
						<CtaBand
							title={`Need help with ${service.inquiry === "shopify" ? "your Shopify store" : service.inquiry === "laravel" ? "an application" : "your WordPress site"}?`}
							text={service.summary}
							label={service.cta}
							service={service.inquiry}
							location={`blog-${post.slug}`}
						/>
					) : (
						<CtaBand title="Need help with your website?" text="I build, redesign and maintain WordPress sites and Shopify stores." label="Discuss my project" location={`blog-${post.slug}`} />
					)}
					{service && (
						<p className="section-foot muted">
							Related service: <Link href={`/services/${service.slug}`}>{service.name}</Link>
						</p>
					)}
				</div>
			</section>
		</>
	);
}
