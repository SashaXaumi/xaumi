import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Header } from "@/components/Header";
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

const description =
	"XAUMI is an independent lab for video and machine learning in Los Angeles: image models, render pipelines, forensic watermarking and video delivery, with an art studio inside it.";

export const metadata: Metadata = {
	title: "XAUMI — Video systems and machine learning",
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
		<html lang="en" className={`${serif.variable} ${GeistSans.variable} ${GeistMono.variable}`}>
			<body>
				<HomeBackground />
				<Grain />
				<Gradient />
				<Header />
				<main className="relative z-10">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
