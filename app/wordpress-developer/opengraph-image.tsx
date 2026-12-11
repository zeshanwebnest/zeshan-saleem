import { developerPages } from "@/lib/developer-pages";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "WordPress development by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: developerPages.wordpress.service.h1, kicker: "Zeshan Saleem · Services" });
}
