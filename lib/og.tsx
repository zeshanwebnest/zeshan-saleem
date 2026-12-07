import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

/** Social preview card in the site's palette. Rendered at build time for each route. */
export function renderOgImage({ title, kicker = "Zeshan Saleem · Software Engineer in Lahore" }: { title: string; kicker?: string }) {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "space-between",
					background: "#FAF9F6",
					padding: "72px 80px",
					color: "#172421",
					borderLeft: "24px solid #175440",
				}}
			>
				<div style={{ display: "flex", fontSize: 30, color: "#475650" }}>{kicker}</div>
				<div style={{ display: "flex", fontSize: title.length > 60 ? 58 : 72, lineHeight: 1.08, letterSpacing: -1.5, maxWidth: 1000 }}>{title}</div>
				<div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 28 }}>
					<div style={{ display: "flex", color: "#175440" }}>zeshansaleem.com</div>
					<div style={{ display: "flex", color: "#475650" }}>WordPress · Shopify · Laravel</div>
				</div>
			</div>
		),
		ogSize,
	);
}
