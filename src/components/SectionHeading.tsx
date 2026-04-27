type Props = {
	id?: string;
	label: string;
};

export function SectionHeading({ id, label }: Props) {
	return (
		<div id={id} className="scroll-mt-24">
			<h2 className="font-mono text-[13px] font-medium tracking-[0.1em] text-fg-quiet uppercase">
				{label}
			</h2>
		</div>
	);
}
