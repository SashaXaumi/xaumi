export function Grain() {
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200">
		<filter id="n">
			<feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
			<feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.6 0" />
		</filter>
		<rect width="100%" height="100%" filter="url(#n)" />
	</svg>`;
	const url = `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;

	return (
		<div
			aria-hidden
			className="pointer-events-none fixed inset-0 z-0"
			style={{
				backgroundImage: url,
				opacity: 0.025,
				mixBlendMode: "overlay",
			}}
		/>
	);
}
