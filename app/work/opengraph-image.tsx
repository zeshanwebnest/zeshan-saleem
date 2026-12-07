import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Selected work by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Selected WordPress, Shopify and Laravel projects" });
}
