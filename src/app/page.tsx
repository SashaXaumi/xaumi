import { OpeningViewport } from "@/components/OpeningViewport";
import { ConfabulatingMind } from "@/components/ConfabulatingMind";
import { ConspiracyInstallation } from "@/components/ConspiracyInstallation";
import { Arion } from "@/components/Arion";
import { NotesSection } from "@/components/NotesSection";
import { SectionBreak } from "@/components/SectionBreak";
import { ToolsList } from "@/components/ToolsList";
import { About } from "@/components/About";

export default function Home() {
	return (
		<div className="px-6 sm:px-10">
			<div className="mx-auto max-w-[640px]">
				<OpeningViewport />

				<div className="mt-[25vh]">
					<ConfabulatingMind />
				</div>

				<div className="mt-[18vh]">
					<ConspiracyInstallation />
				</div>

				<div className="mt-[18vh]">
					<Arion />
				</div>

				<div className="mt-[18vh]">
					<NotesSection />
				</div>

				<div className="mt-[15vh]">
					<SectionBreak id="tools" label="Tools" />
					<ToolsList />
				</div>

				<div className="mt-[12vh]">
					<SectionBreak id="about" label="About" />
					<About />
				</div>
			</div>
		</div>
	);
}
