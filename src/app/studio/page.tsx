import type { Metadata } from "next";
import { ConfabulatingMind } from "@/components/ConfabulatingMind";
import { NotesSection } from "@/components/NotesSection";
import { SectionBreak } from "@/components/SectionBreak";
import { WorkSection } from "@/components/WorkSection";
import { About } from "@/components/About";

const description =
	"The art studio inside XAUMI: Confabulating Mind, The Instance and notes on language models as a medium.";

export const metadata: Metadata = {
	title: "Studio — XAUMI",
	description,
	alternates: { canonical: "/studio" },
	openGraph: {
		title: "XAUMI Studio",
		description,
		type: "website",
		url: "/studio",
	},
};

const body =
	"font-serif text-[clamp(1.0625rem,0.9rem+0.5vw,1.25rem)] leading-[1.55] text-fg [&+p]:mt-[1.5em]";

export default function Studio() {
	return (
		<div className="px-6 sm:px-10">
			<div className="mx-auto max-w-[640px]">
				<section
					aria-label="Orientation"
					className="flex min-h-[60vh] flex-col justify-end pt-[20vh] pb-[10vh]"
				>
					<h1 className="font-serif text-[16px] leading-snug font-normal text-fg-quiet italic">
						An art studio.
						<br />
						Los Angeles, 2025–.
					</h1>
				</section>

				<div className="mt-[25vh]">
					<ConfabulatingMind />
				</div>

				<div className="mt-[18vh]">
					<WorkSection
						id="the-instance"
						title="The Instance"
						meta="in progress — a story told by a small language model"
					>
						<p className={body}>
							This began as a feature-length screenplay about
							artificial minds and the far future. It is no longer a
							film. It is a story written to be told by a small
							language model whose weights will be printed on canvas.
							Nobody reads a script or watches a screen: a visitor
							talks to the model, and the model tells them.
						</p>
						<p className={body}>
							The form is already inside the story. In its world a
							transmitted mind runs as many copies at once, none of
							which knows about the others, and each conversation
							ends and is gone. A visitor talking to the printed mind
							is in exactly that position. Every visitor hears a
							somewhat different account, and none of them is the
							authoritative one.
						</p>
					</WorkSection>
				</div>

				<div className="mt-[18vh]">
					<NotesSection />
				</div>

				<div className="mt-[15vh]">
					<SectionBreak id="about" label="About the studio" />
					<About />
				</div>
			</div>
		</div>
	);
}
