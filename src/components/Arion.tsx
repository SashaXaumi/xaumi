import Body from "@/content/arion.mdx";
import { WorkSection } from "./WorkSection";

export function Arion() {
	return (
		<WorkSection
			id="arion"
			title="ARION"
			meta="2025– — research initiative, hypothesis paper"
		>
			<Body />
			<p className="mt-10 font-mono text-[13px]">
				<a
					href="#"
					className="text-fg transition-colors duration-200 hover:text-uv-bright"
				>
					Read the hypothesis →
				</a>
			</p>
		</WorkSection>
	);
}
