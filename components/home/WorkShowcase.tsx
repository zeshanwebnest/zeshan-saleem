"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

export interface ShowcaseProject {
	slug: string;
	name: string;
	category: string;
	summary: string;
	image?: { src: StaticImageData; alt: string };
	/** Illustration rendered on the server, for projects without a screenshot */
	art?: React.ReactNode;
	domain: string;
	live: boolean;
	liveUrl?: string;
	rows: { label: string; value: string }[];
}

/**
 * Filterable project showcase: one project at a time with a "Project info" table,
 * previous/next buttons and a position counter.
 * All slides share one grid cell, so the stage is always as tall as the tallest project and never jumps;
 * inactive slides are invisible and inert. Every project stays in the HTML as a crawlable link.
 */
export default function WorkShowcase({ projects }: { projects: ShowcaseProject[] }) {
	const categories = useMemo(() => ["All", ...Array.from(new Set(projects.map((project) => project.category)))], [projects]);
	const [filter, setFilter] = useState("All");
	const [index, setIndex] = useState(0);
	const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
	const current = Math.min(index, visible.length - 1);
	const go = (step: number) => setIndex((current + step + visible.length) % visible.length);
	const activeSlug = visible[current]?.slug;

	return (
		<div className="showcase">
			<ul className="filters" aria-label="Filter projects">
				{categories.map((category) => (
					<li key={category}>
						<button
							type="button"
							aria-pressed={filter === category}
							onClick={() => {
								setFilter(category);
								setIndex(0);
							}}
						>
							{category}
						</button>
					</li>
				))}
			</ul>

			<div className="showcase-stage" aria-live="polite">
				{projects.map((project) => {
					const shown = project.slug === activeSlug;
					return (
						<article
							key={project.slug}
							className={`showcase-slide${shown ? " is-active" : ""}`}
							aria-hidden={!shown}
							inert={!shown}
							aria-label={`${project.name}, project ${visible.indexOf(project) + 1} of ${visible.length}`}
						>
							<Link href={`/case-studies/${project.slug}`} className="showcase-media" tabIndex={-1} aria-hidden="true">
								{project.image ? <Image src={project.image.src} alt="" sizes="(min-width: 960px) 540px, 92vw" placeholder="blur" /> : project.art}
							</Link>
							<div className="showcase-body">
								<h3>
									<Link href={`/case-studies/${project.slug}`}>{project.name}</Link>
									<span className={`badge${project.live ? " badge-live" : ""}`}>{project.live ? "Live" : "Site offline"}</span>
								</h3>
								<p className="showcase-summary">{project.summary}</p>
								<p className="info-label">Project info</p>
								<dl className="info-table">
									{project.rows.map((row) => (
										<div key={row.label}>
											<dt>{row.label}</dt>
											<dd>{row.value}</dd>
										</div>
									))}
								</dl>
								<div className="showcase-links">
									<Link href={`/case-studies/${project.slug}`} className="button button-small">
										Read the case study
									</Link>
									{project.liveUrl && (
										<a href={project.liveUrl} className="link-quiet external" target="_blank" rel="noopener">
											Visit {project.domain}
											<span className="visually-hidden"> (opens in a new tab)</span>
										</a>
									)}
								</div>
							</div>
						</article>
					);
				})}
			</div>

			{visible.length > 1 && (
				<div className="showcase-nav">
					<span className="showcase-count">
						{String(current + 1).padStart(2, "0")} / {String(visible.length).padStart(2, "0")}
					</span>
					<button type="button" className="round-button" onClick={() => go(-1)} aria-label="Previous project">
						←
					</button>
					<button type="button" className="round-button" onClick={() => go(1)} aria-label="Next project">
						→
					</button>
				</div>
			)}
		</div>
	);
}
