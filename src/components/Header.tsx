import Link from "next/link";

const items: { href: string; label: string }[] = [
	{ href: "/#work", label: "Work" },
	{ href: "/studio", label: "Studio" },
	{ href: "/#about", label: "About" },
	{ href: "/#contact", label: "Contact" },
];

/**
 * Site header: wordmark left, four links right. One row at every width, so
 * there is no menu button on phones.
 */
export function Header() {
	return (
		<header className="fixed inset-x-0 top-0 z-30 border-b border-white/[0.07] bg-[rgba(10,10,15,0.72)] px-5 backdrop-blur-md sm:px-10">
			<div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between">
				<Link
					href="/"
					aria-label="XAUMI, home"
					className="font-mono text-[15px] font-medium tracking-[0.14em] text-fg transition-colors duration-200 hover:text-uv-bright sm:text-[16px]"
				>
					XAUMI
				</Link>
				<nav aria-label="Main">
					<ul className="flex items-center gap-4 font-mono text-[12px] text-fg-quiet sm:gap-8 sm:text-[13px]">
						{items.map((item) => (
							<li key={item.href}>
								<Link
									href={item.href}
									className="-my-3 inline-block py-3 transition-colors duration-200 hover:text-fg"
								>
									{item.label}
								</Link>
							</li>
						))}
					</ul>
				</nav>
			</div>
		</header>
	);
}
