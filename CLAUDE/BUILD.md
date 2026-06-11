# XAUMI — Build Plan

Implementation plan for the XAUMI studio site. Written to be handed to Claude Code or executed manually.

This document assumes SPEC.md and CONTENT.md are the source of truth for design and copy. This document covers only the technical implementation.

---

## 1. Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, with CSS custom properties for the design tokens defined in SPEC.md §2
- **Hosting:** Vercel (project already in this ecosystem; the simplest path)
- **Domain:** xaumi.com (or whatever the final domain is)
- **Analytics:** Vercel Analytics or Plausible. Both are cookieless. No GA. No analytics-induced cookie banner.

No CMS. The site's content lives in `.mdx` files committed to the repo. When the practice grows, content updates are git commits, which is honest for a site of this scale.

---

## 2. Project structure

```
xaumi-site/
├── app/
│   ├── layout.tsx                 # root layout, fonts, masthead, nav, gradient, grain
│   ├── page.tsx                   # homepage — composes all sections
│   ├── globals.css                # CSS custom properties, base styles
│   ├── arion/
│   │   └── hypothesis/
│   │       └── page.mdx           # the hypothesis paper (or redirect to arXiv)
│   ├── notes/
│   │   └── [slug]/
│   │       └── page.tsx           # full Notes essay page (reads from content/notes/[slug].mdx)
│   └── works/
│       └── [slug]/
│           └── page.tsx           # individual work essay (used when a work ages out of "current")
├── components/
│   ├── Masthead.tsx               # XAUMI top-left, hue drifts with scroll
│   ├── Nav.tsx                    # top-right section index, current section glows UV
│   ├── Gradient.tsx               # lower-right UV bloom, breathing
│   ├── Grain.tsx                  # subtle noise overlay
│   ├── OpeningViewport.tsx        # the orientation block
│   ├── WorkSection.tsx            # generic wrapper for a work entry
│   ├── ConfabulatingMind.tsx      # the current essay, includes textstring on final paragraph
│   ├── ConspiracyInstallation.tsx # short entry
│   ├── Arion.tsx                  # short entry with link to paper
│   ├── NotesSection.tsx           # homepage Notes section: heading + list of NoteCard
│   ├── NoteCard.tsx               # compressed homepage entry (title, year, blurb, Read → link)
│   ├── NoteEssay.tsx              # full essay layout used at /notes/[slug] (reused from work essay layout)
│   ├── ToolsList.tsx              # the trailing tools list
│   ├── About.tsx                  # bio + contact
│   ├── Footer.tsx                 # legal entity line
│   └── TextString.tsx             # the physics effect for the final paragraph
├── content/
│   ├── confabulating-mind.mdx     # essay text
│   ├── conspiracy-installation.mdx
│   ├── arion.mdx
│   ├── about.mdx
│   └── notes/
│       ├── on-language-models.mdx
│       ├── on-writing-in-a-repository.mdx
│       ├── on-being-wrong-about-cosmology.mdx
│       ├── on-the-alien-internet-dump.mdx
│       └── _index.ts              # ordered list of slugs + metadata for homepage rendering
├── lib/
│   └── physics.ts                 # text-as-string simulation logic
├── public/
│   ├── fonts/                     # self-hosted fonts (subset)
│   └── grain.png                  # pre-rendered grain texture (optional)
├── tailwind.config.ts
├── next.config.ts
├── package.json
└── tsconfig.json
```

The content files are MDX so they can carry slight markup (italics, em-dashes, the `· · ·` section breaks) without needing custom JSX. The `<TextString>` component is mounted around the final paragraph of `confabulating-mind.mdx` via MDX components. Notes essays are plain MDX with no custom embedded components — just text, italics, and `· · ·` breaks.

The `content/notes/_index.ts` file is a single source of truth for Notes ordering and homepage metadata. Format roughly:

```ts
export const notes = [
  {
    slug: 'on-language-models',
    title: 'How I Learned to Stop Being Ignorant About Language Models and Start Studying Them',
    year: '2025',
    medium: 'essay',
    blurb: 'Two small experiments at the edges of the medium, and how they changed what I thought language models were.',
  },
  {
    slug: 'on-writing-in-a-repository',
    title: 'On Writing in a Repository',
    year: '2025–',
    medium: 'essay',
    blurb: 'Notes from adapting programmer infrastructure — Git, Markdown, a model that can read the whole project — to the practice of writing screenplays.',
  },
  {
    slug: 'on-being-wrong-about-cosmology',
    title: 'On Being Wrong About Cosmology',
    year: '2025',
    medium: 'essay',
    blurb: 'I had a beautiful idea about the shape of the universe, spent months on it, and then discovered that everyone who could have helped me had already been there.',
  },
  {
    slug: 'on-the-alien-internet-dump',
    title: 'On the Alien Internet Dump',
    year: '2026',
    medium: 'essay',
    blurb: 'A wager about what frontier language models could be made to do for cetacean communication, written through the Greek myth of the poet and the dolphin.',
  },
];
```

`NotesSection.tsx` reads this list and renders one `NoteCard` per entry. The order in the array is the order on the homepage.

---

## 3. Design tokens

Defined as CSS custom properties in `globals.css` and exposed to Tailwind via `tailwind.config.ts`.

```css
:root {
  /* Color */
  --bg: #0A0A0F;
  --bg-warm: #0C0A12;
  --fg: #FFFFFF;
  --fg-quiet: #9A9AA8;
  --fg-faint: #4A4A55;
  --uv: #B026FF;
  --uv-deep: #7A00CC;
  --uv-bright: #D44CFF;

  /* Typography */
  --font-serif: "Editorial New", "Source Serif 4", Georgia, serif;
  --font-mono: "Berkeley Mono", "JetBrains Mono", ui-monospace, monospace;

  /* Animation */
  --bg-drift-duration: 480s;       /* 8 minutes */
  --gradient-breathe-duration: 600s; /* 10 minutes */
}

body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-serif);
  animation: bg-drift var(--bg-drift-duration) infinite alternate ease-in-out;
}

@keyframes bg-drift {
  from { background-color: var(--bg); }
  to { background-color: var(--bg-warm); }
}
```

The animations are deliberately too slow to consciously notice. `prefers-reduced-motion` disables them entirely.

---

## 4. Components, in order of implementation

### Phase 1: Foundation (1–2 days)

**Step 1: Project setup.**
- `npx create-next-app@latest xaumi-site --typescript --tailwind --app --no-src-dir`
- Configure Tailwind v4 with the design tokens from SPEC.md.
- Set up font loading. Self-host the chosen serif and mono with `next/font/local`. Subset to Latin character set + the few symbols used (em-dash, arrows, middot).

**Step 2: Layout primitives.**
- `Masthead.tsx`: fixed top-left, mono, the word `XAUMI`. Reads scroll position via `useEffect` + `requestAnimationFrame` and interpolates color from `--fg` to a UV-tinted white based on `window.scrollY / document.documentElement.scrollHeight`.
- `Gradient.tsx`: fixed lower-right radial gradient, CSS-only animation for the breathing effect.
- `Grain.tsx`: an absolute-positioned div with a small repeating PNG or SVG noise filter. Set `pointer-events: none` and a low opacity. Test with and without; remove if it muddies the UV.
- `Footer.tsx`: simple, mono, faint.

**Step 3: Verify the dark-base aesthetic.**
- Render the layout primitives with placeholder content. Confirm the dark base, the gradient, and the masthead read the way SPEC.md describes. Adjust UV saturation, gradient size, grain opacity. This is the moment to iterate on the visual language before building content.

### Phase 2: Content sections (2–3 days)

**Step 4: Typography system.**
- Set up MDX rendering with `@next/mdx`. Define an `mdx-components.tsx` that maps MDX elements to typed React components honoring the type scale in SPEC.md §2.
- Test render the Confabulating Mind essay from `content/confabulating-mind.mdx`. Confirm line-length, line-height, paragraph spacing.

**Step 5: Section components.**
- `OpeningViewport.tsx`: the orientation block. Two lines of serif italic, well below the masthead. ~60vh of vertical space.
- `WorkSection.tsx`: a generic wrapper that takes title, year/medium line, and children (essay body). Used by ConfabulatingMind, ConspiracyInstallation, Arion.
- `NotesSection.tsx`: homepage Notes section. Reads `content/notes/_index.ts` and renders the section heading (`NOTES`) followed by a stack of `NoteCard` components.
- `NoteCard.tsx`: a compressed homepage entry — title (serif), year/medium (mono), one-sentence blurb (serif), `Read →` link (mono) to `/notes/[slug]`. The arrow is `→` (internal), not `↗` (external).
- `ToolsList.tsx`: renders the four tools in a vertical mono list. Each row is name, dash, description, year, external arrow. Hover state shifts the arrow to UV.
- `About.tsx`: serif paragraphs from `content/about.mdx`, contact email in mono.

**Step 6: Compose the homepage.**
- `app/page.tsx` imports and stacks: OpeningViewport, ConfabulatingMind, ConspiracyInstallation, Arion, NotesSection, the typographic break (horizontal rule + `TOOLS` heading), ToolsList, About, Footer.
- Verify vertical rhythm. Tune section spacing. Confirm that the horizontal rule sits *between Notes and Tools*, not before Notes — Notes belongs to the art-and-writing portion of the page.

**Step 6a: Notes essay pages.**
- `app/notes/[slug]/page.tsx`: dynamic route. Loads the corresponding MDX file from `content/notes/[slug].mdx`. Renders title, year/medium line, and essay body using the same typography system as the Confabulating Mind essay. Uses `NoteEssay.tsx` as the layout component if extracted, or inlines the layout if simpler.
- Set up `generateStaticParams` to pre-render all four current Notes routes at build time. New notes added later are picked up automatically by adding their MDX file and an entry to `content/notes/_index.ts`.
- The persistent nav on these pages collapses to a single back-link to `/` (lean) — see SPEC.md §9.

### Phase 3: Navigation and interaction (1–2 days)

**Step 7: Persistent nav.**
- `Nav.tsx`: fixed top-right, vertical stack of mono links. Each link is an anchor to a section ID (`#confabulating-mind`, `#conspiracy`, `#arion`, `#notes`, `#tools`, `#about`).
- Use `IntersectionObserver` to detect which section is currently in viewport center. Apply `--uv-bright` to the matching nav item.
- Hide on viewports below ~768px (or replace with a small expandable button — decide during implementation).
- On `/notes/[slug]` pages, the Nav component renders in a different mode: a single back-link to `/` (lean toward this) instead of the section list.

**Step 8: Smooth scroll to anchors.**
- CSS `scroll-behavior: smooth` on the html element. With reduced-motion preference, this falls back to instant scroll.

### Phase 4: The textstring effect (2–3 days)

**Step 9: Physics simulation.**
- `lib/physics.ts`: implement a simple verlet-integration simulation. Each character of the affected text becomes a node. Adjacent characters are connected by spring constraints with rest-length equal to their natural typographic spacing. Gravity pulls nodes downward. Drag interaction (mouse or touch) sets a node's position directly; when released, the springs and gravity take over.
- Use `requestAnimationFrame`. Cap simulation rate at 60fps. Pause when the component is offscreen.

**Step 10: TextString component.**
- `TextString.tsx`: takes a string of text. Splits into per-character `<span>` elements positioned absolutely or via transforms. Wires each span to a physics node. Mouse/touch handlers on each span for drag interaction.
- The non-affected portion of the paragraph renders as ordinary inline text. Only the tail (last 30–60 characters, exact range tunable in code) becomes physics-enabled.
- The affected text remains in the DOM as actual text content for accessibility — the visual effect is a layer on top of, not a replacement for, the underlying paragraph.

**Step 11: Integrate with the essay.**
- In `confabulating-mind.mdx`, the final paragraph is wrapped in a custom MDX component that splits it at a marker (e.g. a soft hyphen, or a custom delimiter) and renders the tail with TextString.
- Test on desktop with mouse drag, on iOS with touch, on Android with touch.
- Tune spring stiffness, damping, gravity until the feel is right. Reference: pushmatrix/textstring demo behavior.

### Phase 5: Polish and ship (1–2 days)

**Step 12: Reduced motion.**
- Wrap all animation-bearing components with checks for `(prefers-reduced-motion: reduce)`. Disable: gradient breathing, masthead hue drift, base color drift, textstring effect (paragraph renders as plain text).

**Step 13: Open Graph and metadata.**
- `app/layout.tsx` defines metadata with a typographic OG image. The image is dark base with white serif "XAUMI" and faint UV gradient — generated as a static PNG, or via Next.js's `opengraph-image.tsx` route handler.
- Title: `XAUMI`. Description: brief, no marketing language. Something like `An art studio. Los Angeles. Confabulating Mind, ARION, and other work.`

**Step 14: Performance audit.**
- Lighthouse run. Confirm: LCP under 1.5s, CLS near zero, no layout shifts during font load.
- Confirm fonts are properly subsetted and preloaded.
- Confirm the textstring component is code-split and only loaded when the relevant section is approaching the viewport (`next/dynamic` with no SSR for the physics simulation).

**Step 15: Accessibility audit.**
- Keyboard navigation through all links and nav items.
- Screen reader walkthrough of the essay — confirm the physics-affected paragraph reads correctly as continuous text.
- Color contrast verification (white on `#0A0A0F` is fine; verify the UV-tinted states still pass).

**Step 16: Deploy.**
- Push to Vercel. Configure custom domain. Set up redirect from `xaumimedia.com` (if owned) to `xaumi.com`.

---

## 5. Dependencies

Minimal, in line with the spec's restraint:

```json
{
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@next/mdx": "^15.0.0",
    "@mdx-js/loader": "^3.0.0",
    "@mdx-js/react": "^3.0.0"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/react": "^19.0.0",
    "@types/node": "^22.0.0",
    "tailwindcss": "^4.0.0"
  }
}
```

No animation libraries (Framer Motion, GSAP). The animations described in SPEC.md are simple enough for raw CSS and `requestAnimationFrame`. Adding a library would be heavier than the work it does.

No physics library. The textstring simulation is small enough to write directly. Reference: any verlet-integration tutorial; ~100 lines of vanilla TypeScript.

No icon library. The site uses one symbol (`↗`) which is a Unicode character.

---

## 6. Decisions to make during implementation

These are flagged in SPEC.md as deferred and will need answers when the relevant code is being written:

- **Final typeface licenses.** Editorial New + Berkeley Mono is the recommended pairing but both are paid. Source Serif + JetBrains Mono is the free-tier fallback. Decide based on budget. The site reads well in both.
- **Mobile nav handling.** Hide-entirely or expandable-button. Try hide-entirely first; if testing reveals visitors getting lost on mobile, add the button.
- **Grain on or off.** Implement, evaluate visually, keep or remove.
- **Exact textstring affected range.** Begin with the last sentence; tune during implementation. The cut-off should feel arbitrary enough that the physics effect doesn't seem to "begin" anywhere obvious.
- **ARION paper hosting.** On-site `/arion/hypothesis` as MDX, or external arXiv link. Probably both eventually — host on-site until arXiv accepts, then link out.
- **Nav behavior on `/notes/[slug]`.** Collapse to back-link, or keep full nav with anchor highlighting. Lean toward back-link for cleaner reading; revisit if visitors get disoriented on essay pages.
- **Notes index page.** Whether `/notes` (no slug) renders an index of all essays, or simply redirects to `/#notes` on the homepage. Lean toward redirect for now; create a dedicated index page if/when the section grows past ~8 entries.

---

## 7. Future-proofing

When the next major work begins, the migration pattern is:

1. Move `content/confabulating-mind.mdx` to `content/works/confabulating-mind.mdx`.
2. Create `app/works/confabulating-mind/page.tsx` that renders the full essay.
3. On the homepage, replace the full Confabulating Mind component with a compressed entry: title, year, medium, two-line description, link to the full URL.
4. The new work takes the top slot with its own full essay component.
5. The conspiracy installation, when realized, follows the same pattern — its compressed homepage entry expands into a full essay, then later compresses again.

When a new Notes essay is added:

1. Create `content/notes/[new-slug].mdx` with the essay text.
2. Add an entry to `content/notes/_index.ts` in the desired thematic position.
3. Add the MDX import and map entry in `app/notes/[slug]/page.tsx` (the essay map is static so MDX compiles at build time).
4. The homepage `NotesSection` reads the updated index and renders the new card in its declared position; the sitemap regenerates from the index automatically.
5. Add a line for the essay to `public/llms.txt`.

This is mechanical and well-defined. No re-architecture needed.

---

## 8. What this build plan does not include

- A CMS. The content is in MDX, edited via git. This is correct for a site of this size and update frequency.
- Internationalization. The site is English-only.
- Comments, likes, social features. None of these belong on this site.
- A search function. The site is too small to need one.
- Aggressive human-SEO (keyword tuning, etc.). The site does, however, deliberately welcome crawlers — including AI training crawlers: `robots.ts` allows everything, `sitemap.ts` lists all pages, `public/llms.txt` gives a machine-readable index, and note pages carry Article JSON-LD. All essay text is server-rendered static HTML, readable without JavaScript.
- A newsletter signup. Not on this site.
- Email capture, lead generation, conversion tracking. Not on this site.

The site's job is to be a single, well-made object. Resist additions.
