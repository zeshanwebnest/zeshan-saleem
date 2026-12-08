import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon for iPhone and iPad: the same "Z" monogram as the favicon
export default function AppleIcon() {
	return new ImageResponse(
		(
			<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#a3e635" }}>
				<svg width="120" height="120" viewBox="0 0 32 32">
					<path d="M9.5 9.5h13l-13 13h13" fill="none" stroke="#1f1f24" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
				</svg>
			</div>
		),
		size,
	);
}
