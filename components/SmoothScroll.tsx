"use client";

import { useEffect } from "react";

/**
 * Smooth, eased scrolling for the whole site (Lenis), including in-page anchor links.
 * Skipped for visitors who ask their system to reduce motion; they keep native scrolling.
 */
export default function SmoothScroll() {
	useEffect(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		let destroy: (() => void) | undefined;
		let cancelled = false;
		import("lenis").then(({ default: Lenis }) => {
			if (cancelled) return;
			const lenis = new Lenis({
				autoRaf: true,
				// Shorter glide so scrolling feels responsive, not floaty
				lerp: 0.16,
				wheelMultiplier: 1.15,
				// Offset in-page jumps so headings are not hidden under the sticky header
				anchors: { offset: -88 },
				// Let form fields and scrollable areas keep their own scrolling
				prevent: (node) => node.closest("textarea, select, [data-native-scroll]") !== null,
			});
			destroy = () => lenis.destroy();
		});
		return () => {
			cancelled = true;
			destroy?.();
		};
	}, []);

	return null;
}
