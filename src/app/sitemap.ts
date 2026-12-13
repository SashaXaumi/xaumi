import type { MetadataRoute } from "next";
import { notes } from "@/content/notes/_index";

export default function sitemap(): MetadataRoute.Sitemap {
	const base = "https://xaumi.com";
	return [
		{ url: base, changeFrequency: "monthly", priority: 1 },
		{ url: `${base}/studio`, changeFrequency: "monthly", priority: 0.9 },
		...notes.map((n) => ({
			url: `${base}/notes/${n.slug}`,
			changeFrequency: "yearly" as const,
			priority: 0.8,
		})),
	];
}
