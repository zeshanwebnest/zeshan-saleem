"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface ScrollerItem {
	slug: string;
	name: string;
	text: string;
	meta: string;
	image?: StaticImageData;
	/** Server-rendered illustration for projects without a screenshot */
	art?: React.ReactNode;
}

/**
 * Horizontal scroll slider: cards snap into place, previous/next buttons scroll by one card,
 * and touch, trackpad and keyboard scrolling all work natively.
 */
export default function ProjectScroller({ items, label }: { items: ScrollerItem[]; label: string }) {
	const track = useRef<HTMLUListElement>(null);
	const [edges, setEdges] = useState({ start: true, end: false });

	useEffect(() => {
		const el = track.current;
		if (!el) return;
		const update = () => setEdges({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
		update();
		el.addEventListener("scroll", update, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			el.removeEventListener("scroll", update);
			window.removeEventListener("resize", update);
		};
	}, []);

	const scrollByCard = (direction: number) => {
		const el = track.current;
		const card = el?.querySelector("li");
		if (!el || !card) return;
		el.scrollBy({ left: direction * (card.getBoundingClientRect().width + 16), behavior: "smooth" });
	};

	return (
		<div className="scroller">
			<ul ref={track} className="scroller-track" aria-label={label} tabIndex={0} data-native-scroll>
				{items.map((item) => (
					<li key={item.slug} className="scroller-card">
						<div className="scroller-media">{item.image ? <Image src={item.image} alt="" sizes="320px" placeholder="blur" /> : item.art}</div>
						<p className="scroller-meta">{item.meta}</p>
						<h3>
							<Link href={`/case-studies/${item.slug}`}>{item.name}</Link>
						</h3>
						<p className="scroller-text">{item.text}</p>
					</li>
				))}
			</ul>
			<div className="scroller-nav">
				<button type="button" className="round-button" onClick={() => scrollByCard(-1)} disabled={edges.start} aria-label="Scroll to previous projects">
					←
				</button>
				<button type="button" className="round-button" onClick={() => scrollByCard(1)} disabled={edges.end} aria-label="Scroll to more projects">
					→
				</button>
			</div>
		</div>
	);
}
