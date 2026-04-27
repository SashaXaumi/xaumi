import Body from "@/content/about.mdx";

export function About() {
	return (
		<div className="mt-8">
			<Body />
			<p className="mt-10 font-mono text-[15px] text-fg">
				<a
					href="mailto:x@xaumi.com"
					className="transition-colors duration-200 hover:text-uv-bright"
				>
					x@xaumi.com
				</a>
			</p>
		</div>
	);
}
