import type { Metadata } from "next";
import { absoluteUrl, siteName } from "./site";

interface PageSeo {
	/** Full document title, written per search intent. Not templated, so each page controls its own. */
	title: string;
	description: string;
	/** Site path of the page, e.g. "/services/shopify-development". */
	path: string;
	type?: "website" | "article" | "profile";
	publishedTime?: string;
}

/**
 * Metadata for an indexable page: unique title and description, an absolute self-canonical,
 * and Open Graph / X card data that point at the production origin.
 * Each route also has an opengraph-image file, which Next.js adds as og:image and twitter:image.
 */
export function pageMetadata({ title, description, path, type = "website", publishedTime }: PageSeo): Metadata {
	const url = absoluteUrl(path);
	return {
		title: { absolute: title },
		description,
		alternates: { canonical: url },
		openGraph: {
			title,
			description,
			url,
			siteName,
			locale: "en_GB",
			type,
			...(publishedTime ? { publishedTime } : {}),
		},
		twitter: { card: "summary_large_image", title, description },
	};
}
