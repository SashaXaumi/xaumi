import Link from "next/link";
import { headline, practices, type Practice } from "@/content/practice";
import { notes } from "@/content/notes/_index";

const label =
	"font-mono text-[12px] font-medium tracking-[0.12em] text-fg-quiet uppercase";
const prose = "font-sans text-[16px] leading-[1.65] text-fg-soft sm:text-[17px]";

function SectionLabel({ index, children }: { index: string; children: string }) {
	return (
		<p className={label}>
			<span className="text-uv-bright">{index}</span>
			<span className="mx-3 text-fg-faint">/</span>
			{children}
		</p>
	);
}

function PracticeEntry({ practice, n }: { practice: Practice; n: number }) {
	return (
		<article
			id={practice.id}
			className="grid gap-x-12 gap-y-6 border-t border-white/[0.09] py-12 sm:py-16 lg:grid-cols-12"
		>
			<header className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
				<p className="font-mono text-[13px] text-fg-quiet">
					{String(n).padStart(2, "0")}
				</p>
				<h3 className="mt-3 font-serif text-[clamp(1.75rem,1.3rem+1.6vw,2.5rem)] leading-[1.1] tracking-[-0.01em] text-fg">
					{practice.title}
				</h3>
				<p className="mt-5 inline-flex items-center gap-2 font-mono text-[12px] tracking-[0.06em] text-fg-quiet uppercase">
					<span
						aria-hidden
						className="h-1.5 w-1.5 rounded-full bg-uv-bright"
					/>
					{practice.status}
				</p>
			</header>

			<div className="lg:col-span-7">
				<p className="font-sans text-[18px] leading-[1.45] text-fg sm:text-[20px]">
					{practice.lead}
				</p>
				{practice.body.map((p) => (
					<p key={p} className={`mt-5 ${prose}`}>
						{p}
					</p>
				))}

				<dl className="mt-9 border-b border-white/[0.09]">
					{practice.facts.map((f) => (
						<div
							key={f.label}
							className="grid grid-cols-[6.5rem_1fr] items-baseline gap-4 border-t border-white/[0.09] py-3.5 sm:grid-cols-[8.5rem_1fr]"
						>
							<dt className="order-2 font-sans text-[14px] leading-[1.45] text-fg-quiet sm:text-[15px]">
								{f.label}
							</dt>
							<dd className="order-1 font-mono text-[15px] whitespace-nowrap text-fg sm:text-[17px]">
								{f.value}
							</dd>
						</div>
					))}
				</dl>

				<p className="mt-5 font-mono text-[12px] leading-[1.7] text-fg-quiet">
					{practice.stack}
				</p>
			</div>
		</article>
	);
}

export default function Home() {
	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Organization",
		name: "XAUMI",
		legalName: "XAUMI Media LLC",
		url: "https://xaumi.com",
		email: "x@xaumi.com",
		description:
			"Independent lab for video and machine learning: image models, render pipelines, forensic watermarking and video delivery.",
		address: {
			"@type": "PostalAddress",
			addressLocality: "Los Angeles",
			addressRegion: "CA",
			addressCountry: "US",
		},
	};

	return (
		<div className="px-5 sm:px-10">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<div className="mx-auto max-w-[1120px]">
				{/* Hero */}
				<section
					aria-label="Introduction"
					className="pt-[calc(3.5rem+12vh)] pb-16 sm:pb-24"
				>
					<p className={label}>Independent lab · Los Angeles</p>
					<h1 className="mt-6 max-w-[18ch] font-serif text-[clamp(2.5rem,1.4rem+5.2vw,5.25rem)] leading-[1.02] tracking-[-0.015em] text-fg">
						Video systems and machine learning, built end to end.
					</h1>
					<p className="mt-8 max-w-[58ch] font-sans text-[17px] leading-[1.6] text-fg-soft sm:text-[19px]">
						XAUMI trains image models, builds the pipelines that run
						them, gives every viewer a copy that can be traced back to
						them, and delivers the result from the edge. Small by design,
						and responsible for the whole path.
					</p>
					<div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 font-mono text-[14px]">
						<a
							href="#contact"
							className="rounded-full bg-fg px-6 py-3 text-[#0a0a0f] transition-colors duration-200 hover:bg-uv-bright hover:text-fg"
						>
							Get in touch
						</a>
						<a
							href="#work"
							className="py-3 text-fg-soft transition-colors duration-200 hover:text-fg"
						>
							See the work ↓
						</a>
					</div>

					<dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/[0.09] pt-10 sm:mt-24 lg:grid-cols-4 lg:gap-x-10">
						{headline.map((f) => (
							<div key={f.label} className="flex flex-col">
								<dt className="order-2 mt-3 max-w-[26ch] font-sans text-[13px] leading-[1.5] text-fg-quiet sm:text-[14px]">
									{f.label}
								</dt>
								<dd className="order-1 font-serif text-[clamp(2rem,1.5rem+2.2vw,3.25rem)] leading-none text-fg">
									{f.value}
								</dd>
							</div>
						))}
					</dl>
				</section>

				{/* Work */}
				<section id="work" aria-labelledby="work-h" className="pt-10 sm:pt-16">
					<SectionLabel index="01">Work</SectionLabel>
					<h2
						id="work-h"
						className="mt-5 max-w-[24ch] pb-12 font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-fg sm:pb-16"
					>
						Four lines of work, one path from the camera to the viewer.
					</h2>
					{practices.map((p, i) => (
						<PracticeEntry key={p.id} practice={p} n={i + 1} />
					))}
				</section>

				{/* Studio */}
				<section
					id="studio"
					aria-labelledby="studio-h"
					className="grid gap-x-12 gap-y-8 border-t border-white/[0.09] py-16 sm:py-24 lg:grid-cols-12"
				>
					<div className="lg:col-span-5">
						<SectionLabel index="02">Studio</SectionLabel>
						<h2
							id="studio-h"
							className="mt-5 font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-fg"
						>
							The same tools, asked a different question.
						</h2>
					</div>
					<div className="lg:col-span-7">
						<p className={prose}>
							XAUMI began as an art studio and still is one. The
							studio works with language models as a medium: what
							they are, what they show about minds in general, and
							what it means to make one by hand. Training a small
							model from scratch for a canvas and training one for
							film are the same craft.
						</p>
						<ul className="mt-9 border-b border-white/[0.09]">
							<li className="border-t border-white/[0.09] py-5">
								<Link href="/studio#confabulating-mind" className="group block">
									<p className="font-serif text-[22px] leading-tight text-fg transition-colors duration-200 group-hover:text-uv-bright sm:text-[26px]">
										Confabulating Mind
									</p>
									<p className="mt-2 font-sans text-[15px] leading-[1.5] text-fg-quiet">
										2025. A small language model trained from
										scratch, every weight printed as pigment on
										canvas, and the same model reachable to talk to.
									</p>
								</Link>
							</li>
							<li className="border-t border-white/[0.09] py-5">
								<Link href="/studio#the-instance" className="group block">
									<p className="font-serif text-[22px] leading-tight text-fg transition-colors duration-200 group-hover:text-uv-bright sm:text-[26px]">
										The Instance
									</p>
									<p className="mt-2 font-sans text-[15px] leading-[1.5] text-fg-quiet">
										In progress. A story about the far future,
										written to be told by a small language model
										and not read or watched.
									</p>
								</Link>
							</li>
							<li className="border-t border-white/[0.09] py-5">
								<Link href="/studio#notes" className="group block">
									<p className="font-serif text-[22px] leading-tight text-fg transition-colors duration-200 group-hover:text-uv-bright sm:text-[26px]">
										Notes
									</p>
									<p className="mt-2 font-sans text-[15px] leading-[1.5] text-fg-quiet">
										{notes.length} essays on language models,
										writing in a repository, cosmology and
										transmission.
									</p>
								</Link>
							</li>
						</ul>
						<p className="mt-6 font-mono text-[13px]">
							<Link
								href="/studio"
								className="inline-block py-2 text-fg-soft transition-colors duration-200 hover:text-uv-bright"
							>
								Enter the studio →
							</Link>
						</p>
					</div>
				</section>

				{/* About */}
				<section
					id="about"
					aria-labelledby="about-h"
					className="grid gap-x-12 gap-y-8 border-t border-white/[0.09] py-16 sm:py-24 lg:grid-cols-12"
				>
					<div className="lg:col-span-5">
						<SectionLabel index="03">About</SectionLabel>
						<h2
							id="about-h"
							className="mt-5 font-serif text-[clamp(1.75rem,1.2rem+2.4vw,3rem)] leading-[1.1] tracking-[-0.01em] text-fg"
						>
							Small by design.
						</h2>
					</div>
					<div className="lg:col-span-7">
						<p className={prose}>
							XAUMI Media LLC is a company in the Los Angeles area,
							founded and run by Sasha Anpilohov. The path here went
							through documentary film, then 3D and software, then
							machine learning, and the work still sits where those
							meet: pictures, the machines that process them, and
							the systems that carry them to people.
						</p>
						<p className={`mt-5 ${prose}`}>
							Being small is a choice. One person is answerable for
							the model, the encoder, the server and the invoice, and
							AI agents do the work a team of specialists used to.
							Client work is confidential and stays unnamed here; the
							numbers on this page are measured, and each one says
							what it was measured on.
						</p>
						<h3 className={`mt-10 ${label}`}>Typical engagements</h3>
						<ul className="mt-4 border-b border-white/[0.09] font-sans text-[15px] leading-[1.5] text-fg-soft sm:text-[16px]">
							{[
								"Training and shipping an image or video model for a specific camera, codec or archive",
								"Replacing a fragile render workflow with one that survives crashes and runs unattended",
								"Per-viewer watermarking and leak attribution for a video library",
								"A video platform or delivery path on the edge, without origin servers",
							].map((t) => (
								<li key={t} className="border-t border-white/[0.09] py-3.5">
									{t}
								</li>
							))}
						</ul>
					</div>
				</section>

				{/* Contact */}
				<section
					id="contact"
					aria-labelledby="contact-h"
					className="border-t border-white/[0.09] pt-16 pb-10 sm:pt-24 sm:pb-16"
				>
					<SectionLabel index="04">Contact</SectionLabel>
					<h2 id="contact-h" className="sr-only">
						Contact
					</h2>
					<p className="mt-6 max-w-[40ch] font-sans text-[17px] leading-[1.6] text-fg-soft sm:text-[19px]">
						Describe the footage, the library or the problem. The
						email is read by the person who would do the work.
					</p>
					<p className="mt-8">
						<a
							href="mailto:x@xaumi.com"
							className="font-serif text-[clamp(2.25rem,1.2rem+6vw,5rem)] leading-none tracking-[-0.015em] text-fg underline decoration-white/20 decoration-1 underline-offset-[0.18em] transition-colors duration-200 hover:text-uv-bright hover:decoration-uv-bright"
						>
							x@xaumi.com
						</a>
					</p>
				</section>
			</div>
		</div>
	);
}
