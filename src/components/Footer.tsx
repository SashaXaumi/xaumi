import Link from "next/link";

export function Footer() {
	return (
		<footer className="relative z-10 px-5 pt-[6vh] pb-8 font-mono text-[12px] text-fg-quiet sm:px-10">
			<div className="mx-auto flex max-w-[1120px] flex-col gap-3 border-t border-white/[0.09] pt-6 sm:flex-row sm:items-center sm:justify-between">
				<p>© 2026 XAUMI Media LLC · Los Angeles, California</p>
				<p className="flex gap-6">
					<Link href="/#work" className="transition-colors duration-200 hover:text-fg">
						Work
					</Link>
					<Link href="/studio" className="transition-colors duration-200 hover:text-fg">
						Studio
					</Link>
					<a href="mailto:x@xaumi.com" className="transition-colors duration-200 hover:text-fg">
						x@xaumi.com
					</a>
				</p>
			</div>
		</footer>
	);
}
