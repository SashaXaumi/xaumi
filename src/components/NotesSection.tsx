import { notes } from "@/content/notes/_index";
import { SectionHeading } from "./SectionHeading";
import { NoteCard } from "./NoteCard";

export function NotesSection() {
	return (
		<section id="notes" className="scroll-mt-24">
			<SectionHeading label="Notes" />
			<ul className="mt-10 flex flex-col gap-[3em]">
				{notes.map((note) => (
					<li key={note.slug}>
						<NoteCard note={note} />
					</li>
				))}
			</ul>
		</section>
	);
}
