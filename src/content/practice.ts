/**
 * The company side of the site: what XAUMI builds, as shown on the home page.
 *
 * Rules for this file (see CLAUDE/SPEC.md "Company home page"):
 * - no client names, domains, titles or content, ever;
 * - only numbers that were measured, with the condition they were measured in;
 * - "in production" means running for a paying client today; anything else
 *   is marked "in development".
 */

export type Fact = { value: string; label: string };

export type Practice = {
	id: string;
	title: string;
	status: string;
	lead: string;
	body: string[];
	facts: Fact[];
	stack: string;
};

export const headline: Fact[] = [
	{
		value: "≈3×",
		label: "render throughput against the commercial pipeline it replaced, on the same GPU",
	},
	{
		value: "1",
		label: "encode per title for a watermark that is different for every viewer",
	},
	{
		value: "<1 px",
		label: "error at 8K in VR lens reprojection, against the reference map",
	},
	{
		value: "49",
		label: "written handoffs between two AI agent threads that built one product",
	},
];

export const practices: Practice[] = [
	{
		id: "models",
		title: "Video models and render pipelines",
		status: "In production",
		lead: "Super-resolution models trained in-house, and the engine that runs them.",
		body: [
			"GATE is XAUMI's own inference engine for video models. Networks run through TensorRT and every per-frame step stays on the GPU. It ships with a super-resolution model trained from scratch on purpose-shot footage and built so that the enhanced picture compresses well in H.264.",
			"Around it sits the unglamorous part: chunked renders where a crash or a power cut costs one chunk and not a night, seam checks on the joins, checksummed update bundles, and a self-test on every machine. The pipelines also cover 8K VR, and passthrough VR with a subject mask packed into the frame.",
			"Next is Nitrate AI, a family of models for film restoration. It is in development and one model is not enough for it.",
		],
		facts: [
			{ value: "38 fps", label: "two-variant master render on an RTX 4090; the pipeline it replaced ran at 13" },
			{ value: "1.6–2.5×", label: "faster on 8K VR renders, same card" },
			{ value: "1 chunk", label: "the most a crash can cost" },
		],
		stack: "PyTorch · ONNX · TensorRT · CUDA · ffmpeg · x264 / x265 / NVENC",
	},
	{
		id: "watermarking",
		title: "Forensic watermarking",
		status: "In production",
		lead: "Every viewer gets their own copy. A leaked copy names the account it came from.",
		body: [
			"Each title is encoded once as a sequence of short, nearly identical pieces. Every viewer receives those pieces in a combination that belongs to their account alone, in the stream and in the download. The mark is in the picture itself, cannot be seen, and is designed to survive re-encoding, scaling and screen recording.",
			"Nothing is processed per session: the cost of marking a title is a second encode and a second copy in storage, which is what makes it practical to mark a whole library and not one title a year. The system runs on a subscription video platform today: encoder, edge delivery, and the decoder that reads a leaked clip back to a member.",
		],
		facts: [
			{ value: "1 encode", label: "per title, no per-session processing" },
			{ value: "2", label: "places the mark lives: the stream and the download" },
			{ value: "120 / 120", label: "pieces read back correctly from a real download in a delivery test" },
		],
		stack: "Fragmented MP4 · HLS · Cloudflare Workers",
	},
	{
		id: "delivery",
		title: "Video platforms and delivery",
		status: "In production",
		lead: "A complete video-on-demand business on the edge, from the render box to the viewer.",
		body: [
			"Catalog, checkout, accounts, streaming and downloads, built on Cloudflare Workers with no origin servers. The download is a normal MP4 rebuilt on the fly from the same fragments the stream uses, so no second copy is stored. An unattended render appliance at the client's site receives masters over the LAN, renders, uploads and reports to a web hub, and is updated and controlled remotely.",
			"For VR production there is a set of GPU tools for DaVinci Resolve that replace slower compositing workflows: dual-fisheye to equirectangular, lens alignment and reframing.",
		],
		facts: [
			{ value: "800+", label: "titles converted to fragmented MP4 by remux, without re-encoding" },
			{ value: "0.15 px", label: "median reprojection error at 8K against the reference map" },
			{ value: "30+", label: "versioned update bundles shipped to render machines" },
		],
		stack: "TypeScript · React · Cloudflare Workers / D1 / R2 / KV · DaVinci Resolve DCTL",
	},
	{
		id: "agents",
		title: "Systems built with AI agents",
		status: "Method",
		lead: "Most of this was built by one engineer directing AI coding agents, and it holds up.",
		body: [
			"What makes that work is ordinary discipline applied strictly: a written contract between components, numbered handoff notes in git, and tests against real output before anything is called done. The render appliance and its cloud hub were built by two agent threads on two machines that never spoke except through an API contract and those notes.",
			"The same method produced a private household data system in a few days: read-only collectors, a document library, nightly analysis that states its confidence, and a connector so that non-technical family members can ask their own assistant questions.",
		],
		facts: [
			{ value: "49", label: "numbered handoff notes between the two threads" },
			{ value: "18", label: "tools in the connector for the household system" },
			{ value: "360+", label: "documents in its library, indexed and searchable" },
		],
		stack: "Claude Code · MCP · OAuth · Playwright · systemd · Android",
	},
];
