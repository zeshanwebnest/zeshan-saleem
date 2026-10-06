import type { Metadata } from "next";
import Link from "next/link";
import Layout from "@/components/layout/Layout";
import Contact1 from "@/components/sections/Contact1";
import { blogPosts } from "@/util/blog-posts";

export const metadata: Metadata = {
    title: "Blog | Zeshan Saleem",
    description: "Practical guides on WordPress, Shopify, website maintenance, domains and hosting, and website testing by Zeshan Saleem.",
    alternates: { canonical: "/blog" },
};

export default function BlogPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={1}>
                <div>
                    <section className="section-blog pt-120 pb-120">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8 mx-lg-auto">
                                    <div className="text-center">
                                        <span className="btn btn-gradient d-inline-block text-uppercase">Blog</span>
                                        <h1 className="ds-3 mt-3 mb-4 text-dark">
                                            WordPress & Shopify <span className="text-300">guides from my day-to-day work</span>
                                        </h1>
                                        <p className="text-300 fs-5">
                                            Practical advice on building, customizing, maintaining and launching websites.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4 mt-6">
                                {blogPosts.map((post) => (
                                    <div key={post.slug} className="col-lg-4 col-md-6 col-12">
                                        <article className="resume-card h-100 d-flex flex-column overflow-hidden p-0">
                                            <Link href={`/blog/${post.slug}`} className="bg-linear-2 d-flex align-items-center justify-content-center" style={{ aspectRatio: "16 / 9" }}>
                                                <i className={`${post.icon} text-white`} style={{ fontSize: 56 }} />
                                            </Link>
                                            <div className="p-4 d-flex flex-column flex-grow-1">
                                                <p className="fw-extra-bold text-linear-1 mb-2">{post.dateLabel} · {post.readMinutes} min read</p>
                                                <h2 className="fs-4 fw-semibold mb-3">
                                                    <Link href={`/blog/${post.slug}`} className="text-dark">{post.title}</Link>
                                                </h2>
                                                <p className="text-300 mb-4">{post.description}</p>
                                                <Link href={`/blog/${post.slug}`} className="text-primary-1 fw-semibold mt-auto">
                                                    Read article <i className="ri-arrow-right-up-line" />
                                                </Link>
                                            </div>
                                        </article>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                    <Contact1 />
                </div>
            </Layout>
        </>
    );
}
