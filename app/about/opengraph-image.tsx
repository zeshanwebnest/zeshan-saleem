import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "About Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "About Zeshan Saleem, software engineer in Lahore" });
}
