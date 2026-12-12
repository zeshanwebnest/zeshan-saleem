import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostItem } from "@/components/BlogParts";
import { Breadcrumbs, CtaBand, JsonLd } from "@/components/blocks";
import { blogImages, blogPosts, headingId, blogSeoTitles } from "@/lib/blog-posts";
import { getCaseStudy, getService, profile } from "@/lib/content";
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
	const service = post.service ? getService(post.service) : undefined;
	const caseStudy = post.caseStudy ? getCaseStudy(post.caseStudy) : undefined;
	const url = absoluteUrl(`/blog/${post.slug}`);
	const related = [...blogPosts.filter((item) => item.slug !== post.slug && item.category === post.category), ...blogPosts.filter((item) => item.slug !== post.slug && item.category !== post.category)].slice(0, 3);

	return (
		<>
			<JsonLd
				data={{
					"@context": "https://schema.org",
					"@graph": [
						{
							"@type": "BlogPosting",
							headline: post.title,
							description: post.description,
							datePublished: post.date,
							dateModified: post.dateModified,
							url,
							mainEntityOfPage: url,
							image: absoluteUrl(blogImages[post.slug]?.src ?? `/blog/${post.slug}/opengraph-image`),
							articleSection: post.category,
							keywords: post.keywords.join(", "),
							wordCount: post.wordCount,
							inLanguage: "en-US",
							author: { "@type": "Person", "@id": absoluteUrl("/#person"), name: profile.name, url: absoluteUrl("/about") },
							publisher: { "@type": "Person", "@id": absoluteUrl("/#person"), name: profile.name },
						},
						...(post.faqs.length
							? [
									{
										"@type": "FAQPage",
										mainEntity: post.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
									},
								]
							: []),
					],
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
						<span className="label">{post.category}</span>
						<h1 style={{ maxWidth: "22ch" }}>{post.title}</h1>
						<p className="lead">{post.description}</p>
						<p className="post-meta">
							By <Link href="/about">{profile.name}</Link> · <time dateTime={post.date}>{post.dateLabel}</time> · {post.readMinutes} min read
						</p>
					</div>
				</header>

				{blogImages[post.slug] && (
					<div className="container">
						<figure className="article-image">
							<Image src={blogImages[post.slug].src} alt={blogImages[post.slug].alt} width={1600} height={1000} priority sizes="(min-width: 1180px) 1100px, 94vw" />
							{blogImages[post.slug].caption && <figcaption>{blogImages[post.slug].caption}</figcaption>}
						</figure>
					</div>
				)}
				<div className="container article-layout" style={{ paddingBottom: 64 }}>
					<nav className="toc" aria-label="In this article">
						<p>In this article</p>
						<ol>
							{post.sections.map((section) => (
								<li key={section.heading}>
									<a href={`#${headingId(section.heading)}`}>{section.heading}</a>
								</li>
							))}
							{post.faqs.length > 0 && (
								<li>
									<a href="#faq">Frequently asked questions</a>
								</li>
							)}
						</ol>
					</nav>

					<div className="prose">
						<aside className="key-points" aria-label="Key takeaways">
							<p>Key takeaways</p>
							<ul>
								{post.keyPoints.map((point) => (
									<li key={point}>{point}</li>
								))}
							</ul>
						</aside>

						<p className="lead">{post.intro}</p>

						{post.sections.map((section) => (
							<section key={section.heading}>
								<h2 id={headingId(section.heading)}>{section.heading}</h2>
								{section.paragraphs.map((paragraph) => (
									<p key={typeof paragraph === "string" ? paragraph : paragraph[0]}>
										{typeof paragraph === "string" ? paragraph : paragraph.map((part) =>
											typeof part === "string" ? part : <Link key={part.href} href={part.href}>{part.label}</Link>
										)}
									</p>
								))}
								{section.bullets && (
									<ul>
										{section.bullets.map((bullet) => (
											<li key={bullet}>{bullet}</li>
										))}
									</ul>
								)}
							</section>
						))}

						{caseStudy && (
							<p className="notice" style={{ marginTop: 32 }}>
								See the full case study: <Link href={`/case-studies/${caseStudy.slug}`}>{caseStudy.h1}</Link>.
							</p>
						)}

						{post.faqs.length > 0 && (
							<section>
								<h2 id="faq">Frequently asked questions</h2>
								<div className="faq" style={{ marginTop: 16 }}>
									{post.faqs.map((faq) => (
										<details key={faq.question}>
											<summary>{faq.question}</summary>
											<p>{faq.answer}</p>
										</details>
									))}
								</div>
							</section>
						)}

						<div className="author-box">
							<Image src={profile.photo} alt="" width={64} height={64} />
							<p>
								<strong>Written by {profile.name}</strong>
								Freelance WordPress, Shopify, and Laravel developer for clients in the US and worldwide. Building websites since {profile.since}.{" "}
								<Link href="/about">About me</Link>
							</p>
						</div>
					</div>
				</div>
			</article>

			<section className="section">
				<div className="container">
					{service ? (
						<CtaBand title="What are you looking to build?" text={service.opening} label={service.cta} service={service.inquiry} location={`blog-${post.slug}`} />
					) : (
						<CtaBand title="Need help with your website?" text="I build, redesign and maintain WordPress sites and Shopify stores." label="Discuss my project" location={`blog-${post.slug}`} />
					)}
					{service && (
						<p className="small" style={{ marginTop: 24 }}>
							Related service: <Link href={`/services/${service.slug}`}>{service.name}</Link>
						</p>
					)}
				</div>
			</section>

			<section className="section" aria-labelledby="related-heading">
				<div className="container">
					<div className="section-head">
						<h2 id="related-heading">Related guides</h2>
						<Link href="/blog" className="text-link arrow">
							All articles
						</Link>
					</div>
					<ol className="post-list">
						{related.map((item) => (
							<PostItem key={item.slug} post={item} />
						))}
					</ol>
				</div>
			</section>
		</>
	);
}
