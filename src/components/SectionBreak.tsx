type Props = {
	id?: string;
	label: string;
};

export function SectionBreak({ id, label }: Props) {
	return (
		<div id={id} className="scroll-mt-24">
			<hr className="border-0 border-t border-fg-faint" />
			<h2 className="mt-10 font-mono text-[13px] font-medium tracking-[0.1em] text-fg-quiet uppercase">
				{label}
			</h2>
		</div>
	);
}
