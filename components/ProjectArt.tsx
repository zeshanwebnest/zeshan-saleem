import { useId } from "react";

/**
 * Illustrated thumbnails for projects whose sites are offline and have no approved screenshot.
 * They are labelled "Illustration" so they are never mistaken for screenshots of the real sites.
 * Drawn as inline SVG (16:10) so they stay sharp at any size and need no image files.
 */

const BG = "#0f1412";
const LINE = "#2a332f";
const ACCENT = "#3ddc97";
const TEXT = "#e6ece9";
const MUTED = "#8d9893";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
	// Unique per instance: several illustrations can appear on one page
	const gridId = `art-grid-${useId().replace(/:/g, "")}`;
	return (
		<svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label} className="project-art">
			<rect width="1600" height="1000" fill={BG} />
			<defs>
				<pattern id={gridId} width="40" height="40" patternUnits="userSpaceOnUse">
					<path d="M40 0H0V40" fill="none" stroke="#18201c" strokeWidth="1.5" />
				</pattern>
			</defs>
			<rect width="1600" height="1000" fill={`url(#${gridId})`} />
			{children}
			<g>
				<rect x="1330" y="900" width="210" height="48" rx="24" fill="#18201c" stroke={LINE} strokeWidth="2" />
				<text x="1435" y="932" textAnchor="middle" fill={MUTED} fontFamily="ui-monospace, monospace" fontSize="22">
					Illustration
				</text>
			</g>
		</svg>
	);
}

/** Invest Loft: a marketplace for buying and selling profitable websites */
export function InvestLoftArt() {
	const card = (x: number, y: number, rise: string, delay = 0) => (
		<g transform={`translate(${x} ${y})`} key={`${x}-${y}-${delay}`}>
			<rect width="520" height="250" rx="22" fill="#151c19" stroke={LINE} strokeWidth="2" />
			<rect x="0" y="0" width="520" height="44" rx="22" fill="#1b2420" />
			<rect x="0" y="22" width="520" height="22" fill="#1b2420" />
			<circle cx="30" cy="22" r="7" fill="#2f3a35" />
			<circle cx="54" cy="22" r="7" fill="#2f3a35" />
			<circle cx="78" cy="22" r="7" fill="#2f3a35" />
			<rect x="36" y="78" width="200" height="18" rx="9" fill="#2b3531" />
			<rect x="36" y="112" width="140" height="14" rx="7" fill="#232c28" />
			<polyline points={rise} fill="none" stroke={ACCENT} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
			<rect x="36" y="190" width="120" height="36" rx="18" fill="rgba(61,220,151,0.14)" stroke="rgba(61,220,151,0.5)" strokeWidth="2" />
			<text x="96" y="215" textAnchor="middle" fill={ACCENT} fontFamily="ui-monospace, monospace" fontSize="20" fontWeight="700">
				FOR SALE
			</text>
		</g>
	);
	return (
		<Frame label="Illustration for Invest Loft: website listings marked for sale">
			<text x="110" y="250" fill={ACCENT} fontFamily="ui-monospace, monospace" fontSize="30">
				WordPress platform
			</text>
			<text x="110" y="350" fill={TEXT} fontFamily="ui-monospace, monospace" fontSize="96" fontWeight="700" letterSpacing="-3">
				Invest Loft
			</text>
			<text x="110" y="430" fill={MUTED} fontFamily="Inter, system-ui, sans-serif" fontSize="38">
				Buy or sell profitable
			</text>
			<text x="110" y="482" fill={MUTED} fontFamily="Inter, system-ui, sans-serif" fontSize="38">
				online businesses
			</text>
			<g fontFamily="ui-monospace, monospace" fontSize="26" fill={TEXT}>
				{["Business listings", "Transactions", "Site valuations"].map((item, index) => (
					<g key={item} transform={`translate(110 ${600 + index * 70})`}>
						<rect width="12" height="12" y="-12" rx="3" fill={ACCENT} />
						<text x="30">{item}</text>
					</g>
				))}
			</g>
			{card(930, 150, "300,160 340,150 380,155 420,120 460,110 490,80")}
			{card(1010, 430, "300,170 340,160 380,140 420,145 460,115 490,95", 1)}
			{card(880, 700, "300,165 340,150 380,150 420,125 460,100 490,90", 2)}
		</Frame>
	);
}

/** Scout Court: a Laravel web application for a basketball community */
export function ScoutCourtArt() {
	return (
		<Frame label="Illustration for Scout Court: basketball court line drawing">
			{/* Half court, line drawing */}
			<g fill="none" stroke={LINE} strokeWidth="5">
				<rect x="860" y="120" width="620" height="760" rx="6" />
				<rect x="1060" y="120" width="220" height="300" />
				<path d="M1060 420 A110 110 0 0 0 1280 420" />
				<path d="M920 120 V260 A250 250 0 0 0 1420 260 V120" stroke={ACCENT} strokeOpacity="0.55" />
				<circle cx="1170" cy="880" r="110" />
				<line x1="1110" y1="160" x2="1230" y2="160" stroke={TEXT} strokeOpacity="0.5" />
				<circle cx="1170" cy="190" r="26" stroke={ACCENT} strokeOpacity="0.8" />
			</g>
			{/* Ball */}
			<g transform="translate(1250 560)">
				<circle r="92" fill="#e88a3a" />
				<g fill="none" stroke="#5a2c0c" strokeWidth="6" strokeLinecap="round">
					<circle r="92" />
					<line x1="-92" y1="0" x2="92" y2="0" />
					<line x1="0" y1="-92" x2="0" y2="92" />
					<path d="M-64 -66 C -24 -30 -24 30 -64 66" />
					<path d="M64 -66 C 24 -30 24 30 64 66" />
				</g>
			</g>
			<text x="110" y="250" fill={ACCENT} fontFamily="ui-monospace, monospace" fontSize="30">
				Laravel web application
			</text>
			<text x="110" y="350" fill={TEXT} fontFamily="ui-monospace, monospace" fontSize="96" fontWeight="700" letterSpacing="-3">
				Scout Court
			</text>
			<text x="110" y="430" fill={MUTED} fontFamily="Inter, system-ui, sans-serif" fontSize="38">
				A basketball community
			</text>
			<text x="110" y="482" fill={MUTED} fontFamily="Inter, system-ui, sans-serif" fontSize="38">
				with member accounts
			</text>
			<g fontFamily="ui-monospace, monospace" fontSize="26" fill={TEXT}>
				{["Sign in", "Create account", "Community"].map((item, index) => (
					<g key={item} transform={`translate(110 ${600 + index * 70})`}>
						<rect width="12" height="12" y="-12" rx="3" fill={ACCENT} />
						<text x="30">{item}</text>
					</g>
				))}
			</g>
		</Frame>
	);
}

const art: Record<string, () => React.ReactElement> = {
	"invest-loft": InvestLoftArt,
	"scout-court": ScoutCourtArt,
};

/** Returns the illustration for a project, if one exists */
export function ProjectArt({ slug }: { slug: string }) {
	const Art = art[slug];
	return Art ? <Art /> : null;
}

export const hasProjectArt = (slug: string) => slug in art;
