const items: { id: string; label: string }[] = [
	{ id: "confabulating-mind", label: "Confabulating Mind" },
	{ id: "conspiracy", label: "Conspiracy" },
	{ id: "arion", label: "ARION" },
	{ id: "tools", label: "Tools" },
	{ id: "about", label: "About" },
];

export function Nav() {
	return (
		<nav
			aria-label="Sections"
			className="fixed top-6 right-6 z-30 hidden flex-col items-end gap-2 font-mono text-[13px] text-fg-quiet md:flex"
		>
			{items.map((item) => (
				<a
					key={item.id}
					href={`#${item.id}`}
					className="transition-colors duration-200 hover:text-uv-bright"
				>
					{item.label}
				</a>
			))}
		</nav>
	);
}
