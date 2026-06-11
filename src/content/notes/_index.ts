export type Note = {
	slug: string;
	title: string;
	year: string;
	medium: string;
	blurb: string;
};

export const notes: Note[] = [
	{
		slug: "on-language-models",
		title:
			"How I Learned to Stop Being Ignorant About Language Models and Start Studying Them",
		year: "2025",
		medium: "essay",
		blurb:
			"Two small experiments at the edges of the medium, and how they changed what I thought language models were.",
	},
	{
		slug: "on-writing-in-a-repository",
		title: "On Writing in a Repository",
		year: "2025–",
		medium: "essay",
		blurb:
			"Notes from adapting programmer infrastructure — Git, Markdown, a model that can read the whole project — to the practice of writing screenplays.",
	},
	{
		slug: "on-being-wrong-about-cosmology",
		title: "On Being Wrong About Cosmology",
		year: "2025",
		medium: "essay",
		blurb:
			"I had a beautiful idea about the shape of the universe, spent months on it, and then discovered that everyone who could have helped me had already been there.",
	},
	{
		slug: "on-the-alien-internet-dump",
		title: "On the Alien Internet Dump",
		year: "2026",
		medium: "essay",
		blurb:
			"A wager about what frontier language models could be made to do for cetacean communication, written through the Greek myth of the poet and the dolphin.",
	},
	{
		slug: "on-transmitting-into-space",
		title: "Why We Must Always Transmit Our Knowledge Into Space",
		year: "2026",
		medium: "essay",
		blurb:
			"A civilization is not its people but the shared conceptual surface its minds can reach — and from that definition follows an obligation: transmit everything, always, in every promising direction.",
	},
];

export function getNote(slug: string): Note | undefined {
	return notes.find((n) => n.slug === slug);
}
