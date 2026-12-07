import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Contact Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "What would you like to build or improve?" });
}
