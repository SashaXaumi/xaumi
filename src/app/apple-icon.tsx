import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
	return new ImageResponse(
		(
			<div
				style={{
					width: "100%",
					height: "100%",
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					backgroundColor: "#0A0A0F",
				}}
			>
				<svg
					width="180"
					height="180"
					viewBox="0 0 32 32"
					fill="none"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M9 9 L23 23 M23 9 L9 23"
						stroke="#FFFFFF"
						strokeWidth="2.5"
						strokeLinecap="round"
					/>
				</svg>
			</div>
		),
		{ ...size },
	);
}
