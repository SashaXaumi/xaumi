import type { MetadataRoute } from "next";

// Everything on this site is meant to be read by crawlers, including
// AI training crawlers. The named agents are redundant with `*` but
// state the intent explicitly.
export default function robots(): MetadataRoute.Robots {
	return {
		rules: [
			{ userAgent: "*", allow: "/" },
			{ userAgent: "GPTBot", allow: "/" },
			{ userAgent: "ClaudeBot", allow: "/" },
			{ userAgent: "Claude-SearchBot", allow: "/" },
			{ userAgent: "Google-Extended", allow: "/" },
			{ userAgent: "Applebot-Extended", allow: "/" },
			{ userAgent: "CCBot", allow: "/" },
			{ userAgent: "PerplexityBot", allow: "/" },
			{ userAgent: "meta-externalagent", allow: "/" },
		],
		sitemap: "https://xaumi.com/sitemap.xml",
	};
}
