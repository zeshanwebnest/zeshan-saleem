import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Zeshan Saleem – WordPress, Shopify and Laravel developer";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "WordPress websites and custom Shopify stores" });
}
