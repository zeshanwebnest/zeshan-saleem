import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Zeshan Saleem: custom websites, storefronts and web applications";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Custom websites, storefronts and web applications" });
}
