import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Masthead } from "@/components/Masthead";
import { Nav } from "@/components/Nav";
import { Gradient } from "@/components/Gradient";
import { Grain } from "@/components/Grain";
import { HomeBackground } from "@/components/HomeBackground";
import { Footer } from "@/components/Footer";

const serif = localFont({
	variable: "--font-serif-loaded",
	display: "swap",
	src: [
		{
			path: "../../public/fonts/PPEditorialNew-Regular.woff2",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/PPEditorialNew-Italic.woff2",
			weight: "400",
			style: "italic",
		},
	],
});

const mono = localFont({
	variable: "--font-mono-loaded",
	display: "swap",
	src: [
		{
			path: "../../public/fonts/BerkeleyMonoTrial-Regular.woff2",
			weight: "400",
			style: "normal",
		},
	],
});

const description =
	"An art studio. Los Angeles. Confabulating Mind, ARION, and other work.";

export const metadata: Metadata = {
	title: "XAUMI",
	description,
	metadataBase: new URL("https://xaumi.com"),
	alternates: { canonical: "/" },
	openGraph: {
		title: "XAUMI",
		description,
		type: "website",
		locale: "en_US",
		url: "/",
		siteName: "XAUMI",
	},
	twitter: {
		card: "summary_large_image",
		title: "XAUMI",
		description,
	},
	robots: { index: true, follow: true },
};

export const viewport: Viewport = {
	themeColor: "#0A0A0F",
	colorScheme: "dark",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" className={`${serif.variable} ${mono.variable}`}>
			<body>
				<HomeBackground />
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
