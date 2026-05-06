"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const items: { id: string; label: string }[] = [
	{ id: "confabulating-mind", label: "Confabulating Mind" },
	{ id: "conspiracy", label: "Conspiracy" },
	{ id: "arion", label: "ARION" },
	{ id: "notes", label: "Notes" },
	{ id: "tools", label: "Tools" },
	{ id: "about", label: "About" },
];

export function Nav() {
	const pathname = usePathname();
	const isSubPage =
		pathname?.startsWith("/notes/") || pathname?.startsWith("/lab/") || false;

	const [active, setActive] = useState<string | null>(null);

	useEffect(() => {
		if (isSubPage) return;
		const sections = items
			.map((i) => document.getElementById(i.id))
			.filter((el): el is HTMLElement => el !== null);
		if (sections.length === 0) return;

		const visible = new Set<string>();
		const observer = new IntersectionObserver(
			(entries) => {
				for (const e of entries) {
					if (e.isIntersecting) visible.add(e.target.id);
					else visible.delete(e.target.id);
				}
				const first = items.find((i) => visible.has(i.id));
				setActive(first?.id ?? null);
			},
			{ rootMargin: "-40% 0px -40% 0px", threshold: 0 },
		);
		for (const s of sections) observer.observe(s);
		return () => observer.disconnect();
	}, [isSubPage]);

	if (isSubPage) {
		return (
			<nav
				aria-label="Back"
				className="fixed top-6 right-6 z-30 hidden font-mono text-[13px] md:block"
			>
				<Link
					href="/"
					className="text-fg-quiet transition-colors duration-200 hover:text-uv-bright"
				>
					← Home
				</Link>
			</nav>
		);
	}

	return (
		<nav
			aria-label="Sections"
			className="fixed top-6 right-6 z-30 hidden flex-col items-end gap-2 font-mono text-[13px] md:flex"
		>
			{items.map((item) => {
				const isActive = active === item.id;
				return (
					<a
						key={item.id}
						href={`#${item.id}`}
						aria-current={isActive ? "true" : undefined}
						className={`transition-colors duration-200 ${
							isActive
								? "text-uv-bright"
								: "text-fg-quiet hover:text-fg"
						}`}
					>
						{item.label}
					</a>
				);
			})}
		</nav>
	);
}
