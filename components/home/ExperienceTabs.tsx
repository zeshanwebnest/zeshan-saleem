"use client";

import Link from "next/link";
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

// Timeline axis: January 2020 to December 2026 (the current month for "present" roles)
const AXIS_START = 2020;
const AXIS_END = 2027;
const NOW = "2026-12";
const months = (value: string) => {
	const [year, month] = value.split("-").map(Number);
	return (year - AXIS_START) * 12 + (month - 1);
};
const TOTAL = (AXIS_END - AXIS_START) * 12;
const span = (start: string, end?: string) => {
	const from = months(start);
	const to = months(end ?? NOW) + 1;
	return { left: `${(from / TOTAL) * 100}%`, width: `${((to - from) / TOTAL) * 100}%` };
};
const years = Array.from({ length: AXIS_END - AXIS_START }, (_, index) => AXIS_START + index);

/**
 * Vertical tabs: companies on the left; the selected role, related work and a career timeline on the right.
 * Every panel is rendered (inactive ones are hidden), so all roles stay in the HTML for crawlers.
 * Keyboard: arrow keys move between companies, Home/End jump to the first/last.
 */
export default function ExperienceTabs({ items, degree }: { items: Experience[]; degree: { label: string; start: string; end: string } }) {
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
							const keys: Record<string, number> = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: items.length - 1 };
							if (event.key in keys) {
								event.preventDefault();
								focusTab(keys[event.key]);
							}
						}}
					>
						<span className="xp-mark" aria-hidden="true">
							{initials(item.company)}
						</span>
						<span className="xp-tab-text">
							<span className="xp-company">{item.company}</span>
							<span className="xp-period">{item.period}</span>
							{item.badges.length > 0 && (
								<span className="xp-badges">
									{item.badges.map((badge) => (
										<span key={badge} className="badge">
											{badge}
										</span>
									))}
								</span>
							)}
						</span>
					</button>
				))}
			</div>

			<div className="xp-side">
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
						{item.tools.length > 0 && (
							<ul className="chips" aria-label="Tools">
								{item.tools.map((tool) => (
									<li key={tool}>{tool}</li>
								))}
							</ul>
						)}
						{item.related.length > 0 && (
							<div className="xp-related">
								<p className="xp-related-label">Related work</p>
								<ul>
									{item.related.map((link) => (
										<li key={link.href}>
											{link.href.startsWith("http") ? (
												<a href={link.href} target="_blank" rel="noopener">
													{link.label} ↗<span className="visually-hidden"> (opens in a new tab)</span>
												</a>
											) : (
												<Link href={link.href}>{link.label} →</Link>
											)}
										</li>
									))}
								</ul>
							</div>
						)}
					</div>
				))}

				<figure className="xp-timeline">
					<figcaption>
						<span className="xp-related-label">Career timeline</span>
						<span className="xp-legend">
							Bars overlap where roles ran at the same time
						</span>
					</figcaption>
					<div className="tl-grid" aria-hidden="true">
						{years.map((year) => (
							<span key={year} className="tl-year" style={{ left: `${((year - AXIS_START) / (AXIS_END - AXIS_START)) * 100}%` }}>
								{year}
							</span>
						))}
					</div>
					<ol className="tl-rows">
						{items.map((item, index) =>
							!item.start ? null : (
							<li key={item.id} className={active === index ? "is-active" : undefined}>
								<span className="tl-name">{item.company}</span>
								<span className="tl-track">
									{/* Mouse shortcut to the same role; keyboard users use the tabs on the left */}
									<button
										type="button"
										tabIndex={-1}
										aria-hidden="true"
										className="tl-bar"
										style={span(item.start!, item.end)}
										onClick={() => setActive(index)}
									/>
								</span>
								<span className="visually-hidden">{item.period}</span>
							</li>
							),
						)}
						<li className="tl-edu">
							<span className="tl-name">{degree.label}</span>
							<span className="tl-track">
								<span className="tl-bar" style={span(degree.start, degree.end)} />
							</span>
							<span className="visually-hidden">
								{degree.start.slice(0, 4)} – {degree.end.slice(0, 4)}
							</span>
						</li>
					</ol>
				</figure>
			</div>
		</div>
	);
}
