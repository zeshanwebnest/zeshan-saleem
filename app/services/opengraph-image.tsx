import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Website development services by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Website development services: WordPress, Shopify and Laravel" });
}
