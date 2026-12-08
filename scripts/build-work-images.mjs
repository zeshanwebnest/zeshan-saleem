// Builds the case-study crops in public/images/work from the original captures in source-assets/captures.
// Run with: node scripts/build-work-images.mjs
// Originals stay untouched so crops can be redone. next/image serves AVIF/WebP at responsive sizes from these files.
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp"); // installed with Next.js

const crops = [
	{
		// Finder bar, "Choose your charger" heading, filter sidebar and the first product row (4:3)
		source: "source-assets/captures/evoptix-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/evoptix/evoptix-homepage-filters.webp",
		region: { left: 0, top: 670, width: 1440, height: 1080 },
		width: 1440,
	},
	{
		// Tighter 4:3 crop for cards, so the heading and filter controls stay readable at 360 px wide
		source: "source-assets/captures/evoptix-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/evoptix/evoptix-filters-thumb.webp",
		region: { left: 40, top: 900, width: 760, height: 570 },
		width: 760,
	},
	{
		// Finder bar on its own, used inside the case study
		source: "source-assets/captures/evoptix-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/evoptix/evoptix-charger-finder.webp",
		region: { left: 20, top: 670, width: 1400, height: 210 },
		width: 1400,
	},
	{
		// Electric Miles hero (full width, 16:10, ending above the next section)
		source: "source-assets/captures/electricmiles-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/electric-miles/electric-miles-home.webp",
		region: { left: 0, top: 0, width: 1440, height: 900 },
		width: 1440,
	},
	{
		// Electric Miles product suite section: the four products and their summaries
		source: "source-assets/captures/electricmiles-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/electric-miles/electric-miles-product-suite.webp",
		region: { left: 0, top: 930, width: 1440, height: 1290 },
		width: 1440,
	},
	{
		// Autofocuss Marketing hero (full width, 16:10, ending above the next section)
		source: "source-assets/captures/autofocuss-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/autofocuss/autofocuss-home.webp",
		region: { left: 0, top: 0, width: 1440, height: 900 },
		width: 1440,
	},
	{
		// Autofocuss Marketing sector focus areas
		source: "source-assets/captures/autofocuss-home-desktop-1440-2026-12-07.png",
		out: "public/images/work/autofocuss/autofocuss-focus-areas.webp",
		region: { left: 0, top: 960, width: 1440, height: 800 },
		width: 1440,
	},
	{
		// Advantage hero: firm introduction beside the consultation form (full width, 16:10)
		source: "source-assets/captures/advantage-home-desktop-1440-2026-12-08.png",
		out: "public/images/work/advantage/advantage-home.webp",
		region: { left: 80, top: 0, width: 1280, height: 800 },
		width: 1280,
	},
	{
		// Advantage practice areas: the grid of legal services, each linking to its own page
		source: "source-assets/captures/advantage-home-desktop-1440-2026-12-08.png",
		out: "public/images/work/advantage/advantage-practice-areas.webp",
		region: { left: 0, top: 1290, width: 1440, height: 1000 },
		width: 1440,
	},
];

for (const crop of crops) {
	await mkdir(crop.out.split("/").slice(0, -1).join("/"), { recursive: true });
	const info = await sharp(crop.source).extract(crop.region).resize({ width: crop.width }).webp({ quality: 82 }).toFile(crop.out);
	console.log(`${crop.out} ${info.width}x${info.height} ${Math.round(info.size / 1024)} KB`);
}
