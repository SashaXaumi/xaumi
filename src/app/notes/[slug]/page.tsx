import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { notes, getNote } from "@/content/notes/_index";
import { WorkSection } from "@/components/WorkSection";

import OnLanguageModels from "@/content/notes/on-language-models.mdx";
import OnWritingInARepository from "@/content/notes/on-writing-in-a-repository.mdx";
import OnBeingWrongAboutCosmology from "@/content/notes/on-being-wrong-about-cosmology.mdx";
import OnTheAlienInternetDump from "@/content/notes/on-the-alien-internet-dump.mdx";
import OnTransmittingIntoSpace from "@/content/notes/on-transmitting-into-space.mdx";

const essays: Record<string, React.ComponentType> = {
	"on-language-models": OnLanguageModels,
	"on-writing-in-a-repository": OnWritingInARepository,
	"on-being-wrong-about-cosmology": OnBeingWrongAboutCosmology,
	"on-the-alien-internet-dump": OnTheAlienInternetDump,
	"on-transmitting-into-space": OnTransmittingIntoSpace,
};

export function generateStaticParams() {
	return notes.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
	params,
}: {
	params: Promise<{ slug: string }>;
}): Promise<Metadata> {
	const { slug } = await params;
	const note = getNote(slug);
	if (!note) return {};
	return {
		title: `${note.title} — XAUMI`,
		description: note.blurb,
		alternates: { canonical: `/notes/${note.slug}` },
		openGraph: {
			title: note.title,
			description: note.blurb,
			type: "article",
			url: `/notes/${note.slug}`,
		},
		twitter: {
			card: "summary_large_image",
			title: note.title,
			description: note.blurb,
		},
	};
}

export default async function NotePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = await params;
	const note = getNote(slug);
	const Essay = essays[slug];
	if (!note || !Essay) notFound();

	const jsonLd = {
		"@context": "https://schema.org",
		"@type": "Article",
		headline: note.title,
		description: note.blurb,
		url: `https://xaumi.com/notes/${note.slug}`,
		inLanguage: "en",
		author: { "@type": "Organization", name: "XAUMI" },
		publisher: { "@type": "Organization", name: "XAUMI" },
	};

	return (
		<div className="px-6 sm:px-10">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<div className="mx-auto max-w-[640px] pt-[25vh] pb-[20vh]">
				<WorkSection
					id={note.slug}
					title={note.title}
					meta={`${note.year} — ${note.medium}`}
				>
					<Essay />
				</WorkSection>
			</div>
		</div>
	);
}
