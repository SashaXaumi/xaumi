"use client";

import { useEffect, useRef } from "react";

export function Masthead() {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (reduced) return;

		let frame = 0;

		const update = () => {
			const max = document.documentElement.scrollHeight - window.innerHeight;
			const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
			el.style.setProperty("--p", String(progress));
			frame = 0;
		};

		const onScroll = () => {
			if (frame) return;
			frame = requestAnimationFrame(update);
		};

		update();
		window.addEventListener("scroll", onScroll, { passive: true });
		window.addEventListener("resize", update);
		return () => {
			window.removeEventListener("scroll", onScroll);
			window.removeEventListener("resize", update);
			if (frame) cancelAnimationFrame(frame);
		};
	}, []);

	return (
		<div
			ref={ref}
			aria-hidden
			className="fixed top-6 left-6 z-30 select-none font-mono text-[18px] font-medium tracking-[0.06em]"
			style={{
				color: "color-mix(in oklab, var(--fg), var(--uv-bright) calc(var(--p, 0) * 20%))",
			}}
		>
			XAUMI
		</div>
	);
}
