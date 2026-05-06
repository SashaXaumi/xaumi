import type { Metadata } from "next";
import { HopfFibration } from "@/components/HopfFibration";

export const metadata: Metadata = {
	title: "Hopf — XAUMI Lab",
	robots: { index: false, follow: false },
};

export default function HopfLabPage() {
	return (
		<>
			{/* Fixed full-viewport canvas. Sits below the page chrome (z-0). */}
			<div className="fixed inset-0 z-0">
				<HopfFibration />
			</div>

			{/*
			  Tall scroll spacer. The HopfFibration component watches window.scrollY
			  and maps progress → W rotation angle, so a taller scroll range gives
			  a slower, more felt rotation.
			*/}
			<div className="relative z-10 h-[400vh]" aria-hidden />

			{/* Mono caption, bottom-left. Useful while polishing — remove later. */}
			<p className="pointer-events-none fixed bottom-6 left-6 z-20 font-mono text-[12px] text-fg-faint">
				lab / hopf — scroll rotates W
			</p>
		</>
	);
}
