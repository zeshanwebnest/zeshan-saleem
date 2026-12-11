import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Analytics from "@/components/Analytics";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import SmoothScroll from "@/components/SmoothScroll";
import { siteName, siteUrl } from "@/lib/site";
import "lenis/dist/lenis.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-mono", display: "swap" });

// Defaults only. Every indexable page sets its own title, description, canonical and social data via pageMetadata().
export const metadata: Metadata = {
	metadataBase: new URL(siteUrl),
	applicationName: siteName,
	authors: [{ name: siteName, url: siteUrl }],
	creator: siteName,
	formatDetection: { telephone: false },
};

export const viewport: Viewport = {
	themeColor: "#121614",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
	return (
		<html lang="en-US" className={`${inter.variable} ${mono.variable}`}>
			<body>
				<SiteHeader />
				<main id="main" tabIndex={-1}>
					{children}
				</main>
				<SiteFooter />
				<SmoothScroll />
				<Analytics />
			</body>
		</html>
	);
}
