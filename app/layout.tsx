import type { Metadata } from "next";
import { Urbanist, Playfair_Display, DM_Mono } from "next/font/google";
import "@/public/assets/css/vendors/bootstrap.min.css";
import "@/public/assets/css/vendors/swiper-bundle.min.css";
import "@/public/assets/css/vendors/carouselTicker.css";
import "@/public/assets/css/vendors/magnific-popup.css";
import "@/public/assets/fonts/remixicon/remixicon.css";
import "@/public/assets/css/main.css";
import { profile, skills } from "@/util/portfolio-data";
import { siteUrl } from "@/util/site";

const urbanist = Urbanist({
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--urbanist",
    display: "swap",
});
const playfair_display = Playfair_Display({
    weight: ["400", "500", "600", "700"],
    subsets: ["latin"],
    variable: "--playpair",
    display: "swap",
});
const dmMono = DM_Mono({
    weight: ["300", "400", "500"],
    subsets: ["latin"],
    variable: "--dmMono",
    display: "swap",
});

const title = "Zeshan Saleem | Senior WordPress & Shopify Developer";
const description = "Portfolio of Zeshan Saleem, Senior WordPress and Shopify Developer with three years of experience in PHP, WordPress and Shopify development.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: ["Zeshan Saleem", "WordPress developer", "Shopify developer", "WordPress developer Pakistan", "Shopify store customization", "PHP developer", "Laravel developer", "website maintenance"],
    alternates: { canonical: "/" },
    openGraph: { title, description, url: siteUrl, type: "website" },
};

// Person schema helps search engines connect this site with your name and profile
const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.headline,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    url: siteUrl,
    sameAs: [profile.linkedin],
    knowsAbout: [...skills.map((skill) => skill.name), "Website maintenance", "Domain and hosting management"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" data-bs-theme="dark" className="zelio">
            {/* suppressHydrationWarning: browser extensions can add attributes to <body> before React loads */}
            <body suppressHydrationWarning className={`${urbanist.variable} ${playfair_display.variable} ${dmMono.variable}`}>
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
                {children}
            </body>
        </html>
    );
}
