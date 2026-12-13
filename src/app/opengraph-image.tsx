import { ImageResponse } from "next/og";

export const alt = "XAUMI — video systems and machine learning. Los Angeles.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					flexDirection: "column",
					justifyContent: "flex-end",
					alignItems: "flex-start",
					backgroundColor: "#0A0A0F",
					backgroundImage:
						"radial-gradient(ellipse at 100% 100%, rgba(176, 38, 255, 0.22) 0%, rgba(122, 0, 204, 0.10) 30%, transparent 70%)",
					padding: "80px",
				}}
			>
				<div
					style={{
						color: "#FFFFFF",
						fontSize: 200,
						letterSpacing: "0.06em",
						fontWeight: 500,
						lineHeight: 1,
					}}
				>
					XAUMI
				</div>
				<div
					style={{
						color: "#9A9AA8",
						fontSize: 32,
						marginTop: 32,
					}}
				>
					Video systems and machine learning. Los Angeles.
				</div>
			</div>
		),
		{ ...size },
	);
}
