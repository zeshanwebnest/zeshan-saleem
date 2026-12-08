import Image from "next/image";
import type { ArchiveSite } from "@/lib/content";

/** Sites per row; exported so pages can keep row directions alternating across categories */
export const ROW_SIZE = 13;

function Card({ site, hidden }: { site: ArchiveSite; hidden?: boolean }) {
	return (
		<li className="archive-item" aria-hidden={hidden || undefined}>
			{site.image ? (
				<Image src={site.image} alt={hidden ? "" : `${site.domain} homepage`} width={800} height={500} sizes="260px" loading="lazy" />
			) : (
				<div className="no-shot" aria-hidden="true">
					{site.domain.replace(/^www\./, "").split(".")[0].replace(/-/g, " ")}
				</div>
			)}
			<p>
				<a href={site.url} target="_blank" rel="noopener" className="external" tabIndex={hidden ? -1 : undefined}>
					{site.domain}
					<span className="visually-hidden"> (opens in a new tab)</span>
				</a>
			</p>
		</li>
	);
}

/**
 * Auto-scrolling rows of archive sites, alternating left and right.
 * Each row is rendered twice so the loop is seamless; the copy is hidden from assistive technology
 * and skipped by the keyboard. Rows pause on hover and keyboard focus, and stay still (but scrollable)
 * for visitors who prefer reduced motion.
 */
export default function ArchiveMarquee({ sites, startReversed = false }: { sites: ArchiveSite[]; startReversed?: boolean }) {
	const rows: ArchiveSite[][] = [];
	for (let index = 0; index < sites.length; index += ROW_SIZE) rows.push(sites.slice(index, index + ROW_SIZE));

	return (
		<div className="marquee-group">
			{rows.map((row, index) => {
				const reverse = (index % 2 === 1) !== startReversed;
				return (
					<div key={index} className={`marquee${reverse ? " marquee-reverse" : ""}`} style={{ "--marquee-duration": `${row.length * 5}s` } as React.CSSProperties}>
						<ul className="marquee-track">
							{row.map((site) => (
								<Card key={site.domain} site={site} />
							))}
							{row.map((site) => (
								<Card key={`${site.domain}-copy`} site={site} hidden />
							))}
						</ul>
					</div>
				);
			})}
		</div>
	);
}
