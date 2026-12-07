/** @type {import('next').NextConfig} */

// Template demo pages from the original theme were publicly indexable. They now redirect permanently.
const retiredRoutes = [
	{ source: "/index-2", destination: "/" },
	{ source: "/index-3", destination: "/" },
	{ source: "/work-single", destination: "/work" },
	// Case studies moved from /work/:slug to their own section
	{ source: "/work/:slug", destination: "/case-studies/:slug" },
];

// The old Vercel address (zeshan-saleem.vercel.app, still printed on the CV) serves a duplicate of the site.
// Set REDIRECT_VERCEL_ALIAS=1 in the production environment once you have confirmed in the Vercel dashboard
// that this alias belongs to this project. Preview deployments use other hostnames and are not affected.
const aliasRedirects =
	process.env.REDIRECT_VERCEL_ALIAS === "1"
		? [
				{
					source: "/:path*",
					has: [{ type: "host", value: "zeshan-saleem.vercel.app" }],
					destination: "https://www.zeshansaleem.com/:path*",
					permanent: true,
				},
			]
		: [];

const nextConfig = {
	// Allow the LAN address to load dev resources when testing from other devices
	allowedDevOrigins: ["192.168.100.70"],
	poweredByHeader: false,
	images: {
		formats: ["image/avif", "image/webp"],
	},
	async redirects() {
		return [...aliasRedirects, ...retiredRoutes.map((route) => ({ ...route, permanent: true }))];
	},
};

export default nextConfig;
