import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Layout from "@/components/layout/Layout";
import Contact1 from "@/components/sections/Contact1";
import { blogPosts } from "@/util/blog-posts";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) return {};

    return {
        title: `${post.title} | Zeshan Saleem`,
        description: post.description,
        keywords: post.keywords,
        alternates: { canonical: `/blog/${post.slug}` },
        openGraph: { title: post.title, description: post.description, type: "article", publishedTime: post.date },
    };
}

export default async function BlogPostPage({ params }: Props) {
    const { slug } = await params;
    const post = blogPosts.find((item) => item.slug === slug);
    if (!post) notFound();

    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <article className="section-blog-post pt-120 pb-120">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-8 mx-lg-auto">
                                <Link href="/blog" className="text-primary-1 fw-semibold">
                                    <i className="ri-arrow-left-line" /> All articles
                                </Link>
                                <div className="bg-linear-2 d-flex align-items-center justify-content-center rounded-4 mt-4" style={{ aspectRatio: "21 / 9" }}>
                                    <i className={`${post.icon} text-white`} style={{ fontSize: 88 }} />
                                </div>
                                <h1 className="ds-3 mt-5 mb-3 text-dark">{post.title}</h1>
                                <p className="text-400 mb-5">{post.dateLabel} · {post.readMinutes} min read · By Zeshan Saleem</p>
                                <p className="fs-5 text-300 lh-lg">{post.intro}</p>
                                {post.sections.map((section) => (
                                    <section key={section.heading} className="mt-6">
                                        <h2 className="fw-semibold mb-3 text-dark">{section.heading}</h2>
                                        {section.paragraphs.map((paragraph) => (
                                            <p key={paragraph} className="text-300 fs-6 lh-lg mb-3">{paragraph}</p>
                                        ))}
                                    </section>
                                ))}
                                <div className="resume-card p-4 mt-7">
                                    <h3 className="fs-4 fw-semibold mb-2">Need help with your website?</h3>
                                    <p className="text-300 mb-3">I build, customize and maintain WordPress and Shopify websites. Get in touch to discuss your project.</p>
                                    <Link href="/#contact" className="btn btn-gradient">
                                        Get in touch <i className="ri-arrow-right-up-line" />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
                <Contact1 />
            </Layout>
        </>
    );
}
