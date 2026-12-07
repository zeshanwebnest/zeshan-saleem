import { ogContentType, ogSize, renderOgImage } from "@/lib/og";

export const alt = "Case studies by Zeshan Saleem";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
	return renderOgImage({ title: "Case studies: how the work was built" });
}
