"use client";

import { usePathname } from "next/navigation";
import { HopfFibration } from "./HopfFibration";

/**
 * The Hopf-fibration background, rendered only on the studio page.
 *
 * The company home page, Notes essays (/notes/*) and the lab sandbox (/lab/*)
 * have their own visual treatment and don't get this layer. Mounted at body-level z-0 alongside the
 * other ambient layers (Grain, Gradient) so the studio page content overlays it.
 */
export function HomeBackground() {
	const pathname = usePathname();
	if (pathname !== "/studio") return null;
	return (
		<div
			aria-hidden
			className="pointer-events-none fixed inset-0 z-0"
		>
			<HopfFibration />
		</div>
	);
}
