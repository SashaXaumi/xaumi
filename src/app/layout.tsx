import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Nav } from "@/components/Nav";
import { Gradient } from "@/components/Gradient";
import { Grain } from "@/components/Grain";
import { Footer } from "@/components/Footer";

const serif = localFont({
	variable: "--font-serif-loaded",
	display: "swap",
	src: [
		{
			path: "../../public/fonts/source-serif-4-regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/source-serif-4-italic.woff2",
			weight: "400",
			style: "italic",
		},
		{
			path: "../../public/fonts/source-serif-4-regular.woff2",
			weight: "500",
			style: "normal",
		},
	],
});

const mono = localFont({
	variable: "--font-mono-loaded",
	display: "swap",
	src: [
		{
			path: "../../public/fonts/geist-mono-regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/geist-mono-medium.woff2",
			weight: "500",
			style: "normal",
		},
	],
});

export const metadata: Metadata = {
	title: "XAUMI",
	description:
		"An art studio. Los Angeles. Confabulating Mind, ARION, and other work.",
	metadataBase: new URL("https://xaumi.com"),
	openGraph: {
		title: "XAUMI",
		description:
			"An art studio. Los Angeles. Confabulating Mind, ARION, and other work.",
		type: "website",
		locale: "en_US",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${serif.variable} ${mono.variable}`}>
			<body>
				<Grain />
				<Gradient />
				<Masthead />
				<Nav />
				<main className="relative z-10">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
