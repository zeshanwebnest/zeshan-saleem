import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

// `next lint` was removed in Next.js 16; ESLint runs directly with the flat config.
const config = [
	...nextCoreWebVitals,
	...nextTypescript,
	{ rules: { "react/no-unescaped-entities": "off" } },
	{ ignores: [".next/**", "node_modules/**", "next-env.d.ts", "source-assets/**", ".outbox/**"] },
];

export default config;
