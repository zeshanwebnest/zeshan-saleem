"use client";

import { useRef, useState } from "react";
import type { Experience } from "@/lib/content";

const initials = (name: string) =>
	name
		.split(/[\s-]+/)
		.filter(Boolean)
		.slice(0, 2)
		.map((word) => word[0])
		.join("")
		.toUpperCase();

/**
 * Vertical tabs: companies on the left, the selected role on the right.
 * Every panel is rendered (inactive ones are hidden), so all roles stay in the HTML for crawlers.
 * Keyboard: arrow keys move between companies, Home/End jump to the first/last.
 */
export default function ExperienceTabs({ items }: { items: Experience[] }) {
	const [active, setActive] = useState(0);
	const tabs = useRef<(HTMLButtonElement | null)[]>([]);

	const focusTab = (index: number) => {
		const next = (index + items.length) % items.length;
		setActive(next);
		tabs.current[next]?.focus();
	};

	return (
		<div className="xp">
			<div className="xp-list" role="tablist" aria-label="Companies" aria-orientation="vertical">
				{items.map((item, index) => (
					<button
						key={item.id}
						ref={(el) => {
							tabs.current[index] = el;
						}}
						type="button"
						role="tab"
						id={`xp-tab-${item.id}`}
						aria-selected={active === index}
						aria-controls={`xp-panel-${item.id}`}
						tabIndex={active === index ? 0 : -1}
						className="xp-tab"
						onClick={() => setActive(index)}
						onKeyDown={(event) => {
							if (event.key === "ArrowDown" || event.key === "ArrowRight") {
								event.preventDefault();
								focusTab(index + 1);
							} else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
								event.preventDefault();
								focusTab(index - 1);
							} else if (event.key === "Home") {
								event.preventDefault();
								focusTab(0);
							} else if (event.key === "End") {
								event.preventDefault();
								focusTab(items.length - 1);
							}
						}}
					>
						<span className="xp-mark" aria-hidden="true">
							{initials(item.company)}
						</span>
						<span className="xp-tab-text">
							<span className="xp-company">
								{item.company}
								{item.badges.map((badge) => (
									<span key={badge} className="badge">
										{badge}
									</span>
								))}
							</span>
							<span className="xp-period">{item.period}</span>
						</span>
					</button>
				))}
			</div>

			{items.map((item, index) => (
				<div key={item.id} id={`xp-panel-${item.id}`} role="tabpanel" aria-labelledby={`xp-tab-${item.id}`} hidden={active !== index} className="xp-panel" tabIndex={0}>
					<p className="xp-role">{item.role}</p>
					<p className="xp-meta">
						{item.company} · {item.period} · {item.location}
					</p>
					<ul className="xp-points">
						{item.points.map((point) => (
							<li key={point}>{point}</li>
						))}
					</ul>
					<ul className="chips" aria-label="Tools">
						{item.tools.map((tool) => (
							<li key={tool}>{tool}</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
