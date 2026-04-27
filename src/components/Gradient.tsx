export function Gradient() {
	return (
		<div
			aria-hidden
			className="pointer-events-none fixed bottom-0 right-0 z-0 h-[70vh] w-[70vw]"
			style={{
				background:
					"radial-gradient(ellipse at bottom right, rgba(176, 38, 255, 0.22) 0%, rgba(122, 0, 204, 0.10) 30%, transparent 70%)",
				animation:
					"gradient-breathe var(--gradient-breathe-duration) ease-in-out infinite",
			}}
		/>
	);
}
