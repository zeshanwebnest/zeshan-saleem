import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Website project pricing";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Pricing and quotes for website projects" });
}
