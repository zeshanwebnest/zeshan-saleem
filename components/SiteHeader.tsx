"use client";

import Link from "next/link";
import BrandMark from "@/components/BrandMark";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
	{ href: "/services", label: "Services" },
	{ href: "/work", label: "Work" },
	{ href: "/#experience", label: "Experience" },
	{ href: "/about", label: "About" },
	{ href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
	const pathname = usePathname();
	// The menu remembers the page it was opened on, so it closes by itself after navigation
	const [openOn, setOpenOn] = useState<string | null>(null);
	const open = openOn === pathname;
	const setOpen = (value: boolean) => setOpenOn(value ? pathname : null);

	// Close on Escape
	useEffect(() => {
		if (!open) return;
		const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpenOn(null);
		document.addEventListener("keydown", onKey);
		return () => document.removeEventListener("keydown", onKey);
	}, [open]);

	const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`) || (href === "/work" && pathname.startsWith("/case-studies"));

	return (
		<header className="site-header">
			<a className="skip-link" href="#main">
				Skip to content
			</a>
			<div className="container">
				<div className="header-inner">
				<Link href="/" className="brand" aria-label="Zeshan Saleem, home">
					<BrandMark />
					Zeshan Saleem
				</Link>
				<button
					type="button"
					className="menu-toggle"
					aria-expanded={open}
					aria-controls="site-nav"
					onClick={() => setOpen(!open)}
				>
					<span className="menu-icon" aria-hidden="true" />
					<span>{open ? "Close" : "Menu"}</span>
				</button>
				<nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Main" onClick={(event) => (event.target as Element).closest("a") && setOpenOn(null)}>
					<ul>
						{nav.map((item) => (
							<li key={item.href}>
								<Link href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
					<Link href="/contact" className="button button-primary button-small" data-cta="contact" data-location="header">
						Discuss a project
					</Link>
				</nav>
			</div>
			</div>
		</header>
	);
}
