type Props = {
	id: string;
	title: string;
	meta: string;
	children: React.ReactNode;
};

export function WorkSection({ id, title, meta, children }: Props) {
	return (
		<section id={id} className="scroll-mt-24">
			<h2 className="font-serif text-[clamp(2.25rem,3.5vw+0.5rem,3.5rem)] leading-[1.05] font-normal tracking-[-0.01em] text-fg">
				{title}
			</h2>
			<p className="mt-3 font-mono text-[13px] text-fg-quiet">{meta}</p>
			<div className="mt-10">{children}</div>
		</section>
	);
}
