type Tool = {
	title: string;
	description: string;
	year: string;
	href: string;
};

const tools: Tool[] = [
	{
		title: "Send Video",
		description: "video sharing for filmmakers",
		year: "2025",
		href: "#",
	},
	{
		title: "Deconfabulator",
		description: "stream-of-consciousness to structured text",
		year: "2025",
		href: "#",
	},
	{
		title: "PenPath",
		description: "image-to-plotter-path conversion",
		year: "2024",
		href: "#",
	},
	{
		title: "SignLock",
		description: "encrypted consent management",
		year: "2024",
		href: "#",
	},
];

export function ToolsList() {
	return (
		<ul className="mt-8 flex flex-col gap-6 font-mono text-[15px]">
			{tools.map((t) => (
				<li key={t.title}>
					<a
						href={t.href}
						className="group flex flex-wrap items-baseline gap-x-4 gap-y-1"
					>
						<span className="min-w-[14ch] text-fg transition-colors duration-200 group-hover:text-uv-bright">
							{t.title}
						</span>
						<span className="flex-1 text-fg-quiet">— {t.description}</span>
						<span className="text-fg-quiet">{t.year}</span>
						<span
							aria-hidden
							className="inline-block text-fg-quiet transition-all duration-200 group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-uv-bright"
						>
							↗
						</span>
					</a>
				</li>
			))}
		</ul>
	);
}
