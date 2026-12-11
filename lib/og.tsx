import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Social preview card in the site's palette. Rendered at build time for each route. */
export function renderOgImage({ title, kicker = "Zeshan Saleem · WordPress & Shopify Developer" }: { title: string; kicker?: string }) {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					background: "#1F1F24",
					padding: "72px 80px",
					color: "#E6ECE9",
					borderLeft: "24px solid #A3E635",
				}}
			>
				<div style={{ display: "flex", fontSize: 30, color: "#A5B0AB" }}>{kicker}</div>
				<div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 72, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
				<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
					<div style={{ display: "flex", color: "#A3E635" }}>zeshansaleem.com</div>
					<div style={{ display: "flex", color: "#A5B0AB" }}>Websites · Shopify · Web applications</div>
				</div>
			</div>
		),
		ogSize,
	);
}
