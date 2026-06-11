import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
	return {
		p: ({ children }) => (
			<p className="font-serif text-[clamp(1.0625rem,0.9rem+0.5vw,1.25rem)] leading-[1.55] text-fg [&+p]:mt-[1.5em]">
				{children}
			</p>
		),
		h2: ({ children }) => (
			<h2 className="mt-[4em] mb-[1.5em] font-mono text-[13px] font-medium tracking-[0.1em] text-fg-quiet uppercase">
				{children}
			</h2>
		),
		hr: () => (
			<div
				role="separator"
				aria-hidden
				className="my-[4em] flex justify-center font-serif text-[1rem] tracking-[0.6em] text-fg-faint"
			>
				· · ·
			</div>
		),
		a: ({ href, children }) => (
			<a
				href={href}
				className="text-fg underline decoration-fg-faint underline-offset-4 transition-colors duration-200 hover:text-uv-bright hover:decoration-uv-bright"
			>
				{children}
			</a>
		),
		em: ({ children }) => <em className="italic">{children}</em>,
		strong: ({ children }) => (
			<strong className="font-medium text-fg">{children}</strong>
		),
		...components,
	};
}
