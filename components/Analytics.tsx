"use client";

import Script from "next/script";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;

/**
 * Loads GA4 when a measurement ID is configured, and records two click events site-wide:
 * - email_click for mailto: links
 * - contact_cta_click for links marked data-cta="contact" (service and case-study buttons), with the source page
 * Only page paths and service names are sent; no personal data.
 */
export default function Analytics() {
	useEffect(() => {
		if (!GA_ID) return;
		const onClick = (event: MouseEvent) => {
			const link = (event.target as Element | null)?.closest?.("a");
			if (!link) return;
			const href = link.getAttribute("href") ?? "";
			if (href.startsWith("mailto:")) {
				trackEvent("email_click", { source_page: window.location.pathname, link_location: link.dataset.location });
			} else if (link.dataset.cta === "contact") {
				trackEvent("contact_cta_click", { source_page: window.location.pathname, service: link.dataset.service, link_location: link.dataset.location });
			}
		};
		document.addEventListener("click", onClick);
		return () => document.removeEventListener("click", onClick);
	}, []);

	if (!GA_ID) return null;
	return (
		<>
			<Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
			<Script id="ga-init" strategy="afterInteractive">
				{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
			</Script>
		</>
	);
}
