import type { Metadata, Viewport } from "next";
import { Inter, Instrument_Serif } from "next/font/google";
import Analytics from "@/components/Analytics";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { siteName, siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", display: "swap" });

// Defaults only. Every indexable page sets its own title, description, canonical and social data via pageMetadata().
export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	applicationName: siteName,
	authors: [{ name: siteName, url: siteUrl }],
	creator: siteName,
	formatDetection: { telephone: false },
};

export const viewport: Viewport = {
	themeColor: "#FAF9F6",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en" className={`${inter.variable} ${serif.variable}`}>
			<body>
				<SiteHeader />
				<main id="main" tabIndex={-1}>
					{children}
				</main>
				<SiteFooter />
				<Analytics />
			</body>
		</html>
	);
}
