import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Zeshan Saleem blog";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Guides for website owners" });
}
