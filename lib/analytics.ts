// Thin wrapper around GA4's gtag. Does nothing unless NEXT_PUBLIC_GA_MEASUREMENT_ID is set and the script loaded.
// Never pass names, email addresses, message text or other personal details as event parameters.

type EventParams = Record<string, string | number | undefined>;

declare global {
	interface Window {
		gtag?: (command: "event", name: string, params?: EventParams) => void;
	}
}

export function trackEvent(name: "generate_lead" | "email_click" | "contact_cta_click", params: EventParams = {}) {
	if (typeof window === "undefined" || typeof window.gtag !== "function") return;
	window.gtag("event", name, params);
}
