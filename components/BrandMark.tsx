/** "Z" monogram: lime rounded square with a charcoal Z. Decorative next to the name, so hidden from screen readers. */
export default function BrandMark({ size = 30 }: { size?: number }) {
	return (
		<svg className="brand-mark" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
			<rect width="32" height="32" rx="8" fill="#a3e635" />
			<path d="M9.5 9.5h13l-13 13h13" fill="none" stroke="#1f1f24" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}
