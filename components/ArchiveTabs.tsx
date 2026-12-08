"use client";

import { useRef, useState } from "react";
import ArchiveMarquee from "@/components/ArchiveMarquee";
import type { ArchiveSite } from "@/lib/content";

const slug = (category: string) => category.toLowerCase().replace(/[^a-z]+/g, "-");

/**
 * Category tabs for the website archive. The chosen category shows as two moving rows;
 * the others stay in the HTML (hidden) so every site remains crawlable.
 * Keyboard: arrow keys move between tabs.
 */
export default function ArchiveTabs({ groups }: { groups: { category: string; sites: ArchiveSite[] }[] }) {
	const [active, setActive] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);
	const select = (index: number) => {
		const next = (index + groups.length) % groups.length;
		setActive(next);
		tabs.current[next]?.focus();
	};

	return (
		<div className="archive-tabs">
			<div className="archive-nav" role="tablist" aria-label="Archive categories">
				{groups.map((group, index) => (
					<button
						key={group.category}
						ref={(el) => {
							tabs.current[index] = el;
						}}
						type="button"
						role="tab"
						id={`archive-tab-${slug(group.category)}`}
						aria-selected={active === index}
						aria-controls={`archive-panel-${slug(group.category)}`}
						tabIndex={active === index ? 0 : -1}
						onClick={() => setActive(index)}
						onKeyDown={(event) => {
							if (event.key === "ArrowRight") {
								event.preventDefault();
								select(index + 1);
							} else if (event.key === "ArrowLeft") {
								event.preventDefault();
								select(index - 1);
							}
						}}
					>
						{group.category} <span className="tab-count">({group.sites.length})</span>
					</button>
				))}
			</div>
			{groups.map((group, index) => (
				<div
					key={group.category}
					id={`archive-panel-${slug(group.category)}`}
					role="tabpanel"
					aria-labelledby={`archive-tab-${slug(group.category)}`}
					hidden={active !== index}
				>
					<ArchiveMarquee sites={group.sites} />
				</div>
			))}
		</div>
	);
}
