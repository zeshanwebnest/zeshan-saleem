import { getImageProps, type StaticImageData } from "next/image";

interface Props {
	/** Wide crop shown from `breakpoint` up */
	wide: StaticImageData;
	/** Tighter crop for phones, so text inside the screenshot stays readable */
	narrow: StaticImageData;
	alt: string;
	sizes: string;
	breakpoint?: number;
	priority?: boolean;
}

/** Art-directed screenshot: one <picture> with a phone crop and a desktop crop, each served at responsive sizes. */
export default function ResponsiveShot({ wide, narrow, alt, sizes, breakpoint = 900, priority = false }: Props) {
	const common = { alt, sizes, priority };
	const {
		props: { srcSet: wideSrcSet },
	} = getImageProps({ ...common, src: wide });
	const {
		props: { srcSet: narrowSrcSet, ...rest },
	} = getImageProps({ ...common, src: narrow });

	return (
		<picture>
			<source media={`(min-width: ${breakpoint}px)`} srcSet={wideSrcSet} width={wide.width} height={wide.height} />
			{/* eslint-disable-next-line jsx-a11y/alt-text -- alt is passed through rest */}
			<img {...rest} srcSet={narrowSrcSet} />
		</picture>
	);
}
