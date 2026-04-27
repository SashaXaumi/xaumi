import Link from "next/link";
import type { Note } from "@/content/notes/_index";

type Props = {
	note: Note;
};

export function NoteCard({ note }: Props) {
	const meta = `${note.year} — ${note.medium}`;
	return (
		<article>
			<Link href={`/notes/${note.slug}`} className="group block">
				<h3 className="font-serif text-[clamp(1.5rem,1.5rem+0.5vw,1.875rem)] leading-[1.2] font-normal tracking-[-0.005em] text-fg transition-colors duration-200 group-hover:text-uv-bright">
					{note.title}
				</h3>
				<p className="mt-2 font-mono text-[13px] text-fg-quiet">{meta}</p>
				<p className="mt-3 font-serif text-[clamp(1.0625rem,0.9rem+0.5vw,1.25rem)] leading-[1.55] text-fg">
					{note.blurb}
				</p>
				<p className="mt-3 font-mono text-[13px] text-fg-quiet transition-colors duration-200 group-hover:text-uv-bright">
					Read →
				</p>
			</Link>
		</article>
	);
}
