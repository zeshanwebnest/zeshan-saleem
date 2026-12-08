import Image from "next/image";
import type { ArchiveSite } from "@/lib/content";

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
 * Two auto-scrolling rows of archive sites: the first moves left, the second right.
 * (Six sites or fewer fit in one row.) Each row is rendered twice so the loop is seamless;
 * the copy is hidden from assistive technology and skipped by the keyboard.
 * Rows pause on hover and keyboard focus, and stay still (but scrollable) for reduced motion.
 */
export default function ArchiveMarquee({ sites }: { sites: ArchiveSite[] }) {
	const half = Math.ceil(sites.length / 2);
	const rows = sites.length > 6 ? [sites.slice(0, half), sites.slice(half)] : [sites];

	return (
		<div className="marquee-group">
			{rows.map((row, index) => (
				<div key={index} className={`marquee${index % 2 === 1 ? " marquee-reverse" : ""}`} style={{ "--marquee-duration": `${row.length * 5}s` } as React.CSSProperties}>
					<ul className="marquee-track">
						{row.map((site) => (
							<Card key={site.domain} site={site} />
						))}
						{row.map((site) => (
							<Card key={`${site.domain}-copy`} site={site} hidden />
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
