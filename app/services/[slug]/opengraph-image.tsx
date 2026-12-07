import { getService, services } from "@/lib/content";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Website development service by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export function generateStaticParams() {
	return services.map((item) => ({ slug: item.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
	const item = getService((await params).slug);
	return renderOgImage({ title: item?.h1 ?? "Zeshan Saleem", kicker: "Zeshan Saleem · Services" });
}
