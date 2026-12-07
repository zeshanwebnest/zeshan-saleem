"use client";

import { useState } from "react";

/**
 * Category buttons for the blog index. All articles stay in the HTML for crawlers;
 * filtering only hides cards in the browser.
 */
export default function BlogFilter({ categories, children }: { categories: string[]; children: React.ReactNode }) {
	const [active, setActive] = useState("All");
	return (
		<div className="blog-filter" data-active={active}>
			<ul className="archive-nav" aria-label="Filter articles by topic">
				{["All", ...categories].map((category) => (
					<li key={category}>
						<button type="button" aria-pressed={active === category} onClick={() => setActive(category)}>
							{category}
						</button>
					</li>
				))}
			</ul>
			<style>{active === "All" ? "" : `.blog-filter .post-card:not([data-category="${active}"]){display:none}`}</style>
			{children}
		</div>
	);
}
