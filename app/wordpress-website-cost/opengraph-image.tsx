import { costGuides } from "@/lib/cost-guides";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "WordPress website cost guide";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: costGuides.wordpress.title, kicker: "Zeshan Saleem · Cost guides" });
}
