import type { MetadataRoute } from "next";
import { blogPosts } from "@/util/blog-posts";
import { siteUrl } from "@/util/site";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", "/services", "/work", "/blog"].map((path) => ({
        url: `${siteUrl}${path}`,
        lastModified: new Date(),
    }));
    const articles = blogPosts.map((post) => ({
        url: `${siteUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
    }));
    return [...pages, ...articles];
}
