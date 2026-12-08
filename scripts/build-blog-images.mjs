// Builds blog featured images (1600x1000) from real screenshots of client work in the portfolio.
// Run with: node scripts/build-blog-images.mjs
// Composites sit on a neutral background with a plain label, so each image shows exactly which site it is.
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const sharp = require("sharp"); // installed with Next.js

const W = 1600;
const H = 1000;
const BG = "#232329";
const OUT = "public/images/blog";

const label = (text, width) =>
	Buffer.from(
		`<svg width="${width}" height="44"><text x="0" y="30" font-family="Inter, Arial, sans-serif" font-size="26" fill="#c9cfcc">${text}</text></svg>`,
	);

async function single(source, out) {
	// One screenshot filling the frame (sources are already 16:10)
	await sharp(source).resize(W, H, { fit: "cover", position: "top" }).webp({ quality: 84 }).toFile(`${OUT}/${out}.webp`);
	console.log(out);
}

async function sideBySide(left, right, out) {
	const w = 720;
	const h = Math.round(w * 0.625);
	const top = Math.round((H - h - 50) / 2);
	await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
		.composite([
			{ input: await sharp(left.file).resize(w, h, { fit: "cover", position: "top" }).toBuffer(), left: 60, top },
			{ input: label(left.label, w), left: 60, top: top + h + 14 },
			{ input: await sharp(right.file).resize(w, h, { fit: "cover", position: "top" }).toBuffer(), left: W - 60 - w, top },
			{ input: label(right.label, w), left: W - 60 - w, top: top + h + 14 },
		])
		.webp({ quality: 84 })
		.toFile(`${OUT}/${out}.webp`);
	console.log(out);
}

async function desktopAndPhone(desktop, phone, out) {
	const dw = 1060;
	const dh = Math.round(dw * 0.625);
	const ph = dh;
	const phoneBuf = await sharp(phone.file).extract({ left: 0, top: 0, width: 780, height: 1500 }).resize({ height: ph }).toBuffer();
	const pw = (await sharp(phoneBuf).metadata()).width;
	const top = Math.round((H - dh - 50) / 2);
	await sharp({ create: { width: W, height: H, channels: 3, background: BG } })
		.composite([
			{ input: await sharp(desktop.file).resize(dw, dh, { fit: "cover", position: "top" }).toBuffer(), left: 70, top },
			{ input: label(desktop.label, dw), left: 70, top: top + dh + 14 },
			{ input: phoneBuf, left: W - 70 - pw, top },
			{ input: label(phone.label, pw + 60), left: W - 70 - pw, top: top + dh + 14 },
		])
		.webp({ quality: 84 })
		.toFile(`${OUT}/${out}.webp`);
	console.log(out);
}

async function typeCover(title, kicker, out) {
	// Plain typographic cover for posts with no genuine image yet
	const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
		<rect width="100%" height="100%" fill="${BG}"/>
		<text x="120" y="420" font-family="Inter, Arial, sans-serif" font-size="34" fill="#a3e635">${kicker}</text>
		${title.map((line, i) => `<text x="120" y="${520 + i * 96}" font-family="Inter, Arial, sans-serif" font-weight="600" font-size="84" fill="#eef1ef" letter-spacing="-2">${line}</text>`).join("")}
	</svg>`;
	await sharp(Buffer.from(svg)).webp({ quality: 90 }).toFile(`${OUT}/${out}.webp`);
	console.log(out);
}

await mkdir(OUT, { recursive: true });
const A = "public/images/archive";
await sideBySide(
	{ file: `${A}/titanlandscapeimprovement-com.jpg`, label: "WordPress · titanlandscapeimprovement.com" },
	{ file: `${A}/theworldofhsy-com.jpg`, label: "Shopify · theworldofhsy.com" },
	"wordpress-vs-shopify-which-platform-to-choose",
);
await single(`${A}/theworldofhsy-com.jpg`, "shopify-store-customization-guide");
await single(`${A}/windsorhandy-com.jpg`, "wordpress-website-maintenance-checklist");
await single(`${A}/autofocuss-com.jpg`, "domain-and-hosting-basics-for-wordpress");
await desktopAndPhone(
	{ file: `${A}/electricmiles-com.jpg`, label: "electricmiles.com at desktop width" },
	{ file: "source-assets/captures/electricmiles-home-mobile-390-2026-12-08.png", label: "and on a phone" },
	"how-to-test-a-website-before-launch",
);
await single("public/images/work/evoptix/evoptix-homepage-filters.webp", "custom-shopify-theme-vs-ready-made-theme");
await single(`${A}/clearearservices-co-uk.jpg`, "wordpress-redesign-vs-rebuild-vs-migration");
await single("public/images/work/evoptix/evoptix-filters-thumb.webp", "shopify-homepage-product-filters");
await typeCover(["Planning a Laravel", "dashboard"], "Laravel · Planning guide", "planning-a-laravel-dashboard");
