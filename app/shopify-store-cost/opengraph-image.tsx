import { costGuides } from "@/lib/cost-guides";
import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Shopify store cost guide";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: costGuides.shopify.title, kicker: "Zeshan Saleem · Cost guides" });
}
