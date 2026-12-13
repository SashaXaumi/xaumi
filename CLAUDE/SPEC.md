# XAUMI — Site Specification

> **2026-12-13: the site is now the company site.** The home page (`/`) presents XAUMI as an
> independent lab for video and machine learning; the art studio described in the rest of this
> document lives unchanged at `/studio` (essays at `/notes/[slug]`). Sections 1 and 3 below describe
> the studio page, not the home page.
>
> **Company home page** (`src/app/page.tsx`, copy and numbers in `src/content/practice.ts`):
> hero with four headline numbers, Work (four lines: video models and render pipelines, forensic
> watermarking, video platforms and delivery, systems built with AI agents), Studio teaser, About,
> Contact. Header is one row at every width (no menu button). Type: PP Editorial New for headings,
> Geist Sans for body, Geist Mono for labels (the Berkeley Mono trial font was removed).
>
> Rules for the company copy, decided by the owner:
> - never name a client, its domains, titles or content; client work is "a subscription video platform";
> - no link to, and no mention of, the separate watermarking company;
> - no comparison with a named competitor; "the commercial pipeline it replaced" is the wording;
> - the watermark is described only as far as `practice.ts` does (no carrier, no mechanism detail);
> - GATE and its super-resolution model are shipped and in production; Nitrate AI (film restoration)
>   is in development and must be labelled so;
> - personal projects (mining, game tools, homelab) and anything about the family system that could
>   identify a person or a school stay off the site;
> - every number states what it was measured on.

A studio site for XAUMI Media LLC, addressing an art-world audience first. Single page, dark, typographic, restrained. Built in Next.js.

---

## 1. Position

The site is an artwork-adjacent object, not a marketing surface. It exists to make the studio's practice legible to curators, critics, fellow practitioners, and residency committees. Apple developer enrollment and bank credibility are satisfied as a side effect of looking serious to the primary audience.

The site does not depict the artworks. Visitors who want to see the work go to the gallery. The site is a text object, organized around essays.

The voice is first person where the studio's maker is speaking (essays, about), no-person where the studio is being described as an entity (orientation, masthead). Bay Area register: thinking-out-loud, willing to stay with uncertainty, technically literate, openly curious.

---

## 2. Design system

### Color

Base: near-black with a slight UV temperature.
- `--bg`: `#0A0A0F` (anchor; very slightly cool)
- The base shifts imperceptibly during a visit, drifting between `#0A0A0F` and `#0C0A12`. The shift is slow enough that no single moment registers it. Implementation: a CSS animation on `--bg` over a long duration (5–10 minutes per cycle).

Type: pure white.
- `--fg`: `#FFFFFF` for primary text
- `--fg-quiet`: `#9A9AA8` for metadata, mono details, captions
- `--fg-faint`: `#4A4A55` for the most recessive elements (footer, year lines on tools list)

Accent: UV / blacklight purple.
- `--uv`: `#B026FF` (anchor)
- `--uv-deep`: `#7A00CC` (for gradient bottom)
- `--uv-bright`: `#D44CFF` (for active/hover states)

The UV color is used in three places only:
1. The lower-right gradient bloom (always present, ambient).
2. The masthead `XAUMI` shifts hue subtly with scroll position — drifts between white and a desaturated UV tint, never going fully saturated.
3. Interaction states — hover on links, active section in the nav. These go to `--uv-bright`.

### The lower-right gradient

A radial gradient anchored in the lower-right corner of the viewport, fixed-position, sitting behind all content. Bleeds upward and inward, fading to transparent.

```
position: fixed;
bottom: 0;
right: 0;
width: 70vw;
height: 70vh;
background: radial-gradient(
  ellipse at bottom right,
  rgba(176, 38, 255, 0.22) 0%,
  rgba(122, 0, 204, 0.10) 30%,
  transparent 70%
);
pointer-events: none;
z-index: 0;
```

The gradient breathes — its opacity oscillates very slowly (8–12 minute period) between `0.18` and `0.26`. Imperceptible in the moment. The site gets warmer and cooler over time.

### Grain

A subtle film grain over the entire base. SVG noise filter or pre-rendered PNG, 2–3% opacity, fixed position behind content, blend-mode `overlay` or `soft-light`. The grain prevents the UV gradient from looking digital-clean and gives the dark base material weight. Removable if it doesn't sit right when implemented.

### Typography

Two families.

**Serif** for prose, essay body, and work titles. Candidate faces:
- *Editorial New* (paid, ABC Dinamo) — recommended primary
- *GT Sectra* (paid, Grilli Type) — alternative
- *Source Serif 4* (free, Adobe) — fallback if budget is tight

The serif handles essay text, work titles, the orientation line, the about section.

**Mono** for metadata, the tools list, the navigation, the footer, year/medium lines, and any technical asides. Candidate faces:
- *Berkeley Mono* (paid, Berkeley Graphics) — recommended primary, has the right character
- *JetBrains Mono* (free) — fallback
- *Geist Mono* (free, Vercel) — alternative

The mono is used at smaller sizes than the serif. Type scale below.

### Type scale

Designed for generous reading conditions. Body line-length around 65–72 characters.

| Element | Size (desktop) | Family | Weight | Notes |
|---|---|---|---|---|
| `XAUMI` masthead | 18px | mono | 500 | letter-spacing 0.06em, tracked |
| Nav items | 13px | mono | 400 | quiet by default |
| Orientation line | 16px | serif italic | 400 | the studio sub-line |
| Work title | 48–56px | serif | 400 | generous, slightly tighter tracking |
| Year/medium line | 13px | mono | 400 | `--fg-quiet` |
| Essay body | 19–20px | serif | 400 | line-height 1.55, max-width ~640px |
| Section heading (Tools, About) | 13px | mono | 500 | uppercase, letter-spacing 0.1em |
| Tools list entry | 15px | mono | 400 | one line each |
| Footer | 12px | mono | 400 | `--fg-faint` |

Mobile scales down by ~15% across the board. Work title becomes 36px, essay body becomes 17px, etc. Margins tighten correspondingly.

### Vertical rhythm

The page breathes. Generous space between sections.

- Between opening and first work: 25vh
- Between work entries: 18–20vh
- Between works section and tools: 15vh, with a single horizontal rule (`--fg-faint`, 1px, full-width-of-content)
- Between tools and about: 12vh
- Between about and footer: 8vh

Within an essay, paragraph spacing is 1.5em. Between essay sections (the horizontal-rule breaks within `Confabulating Mind`), 4em.

---

## 3. Page architecture

Single page. Works move to their own routes only when they age out of "current" status. Today, that means the homepage carries everything.

### Top-to-bottom

```
1. Masthead + orientation       ─ opening viewport
2. Confabulating Mind           ─ current work, full essay
3. [Conspiracy installation]    ─ in development, two paragraphs
4. ARION                        ─ research work, paragraph + link to paper
5. Notes                        ─ section heading + compressed entries linking to /notes/[slug]
6. Tools                        ─ list of utilities, external links
7. About                        ─ short bio, contact
8. Footer                       ─ XAUMI MEDIA LLC, location, year
```

### Persistent elements

- **Masthead**: `XAUMI` top-left, fixed position. Mono, 18px, letter-spaced. Hue drifts with scroll (white at top, slight UV cast at the bottom of the page, smoothly interpolated by scroll position).
- **Navigation**: top-right, fixed position. Vertical stack of section names in mono, 13px, `--fg-quiet`. As of v1, the nav lists: *Confabulating Mind, Conspiracy, ARION, Notes, Tools, About* — six items, in the order they appear on the page. The current section (whichever is closest to the viewport's vertical center) becomes `--uv-bright`. Click scrolls to section. On `/notes/[slug]` essay pages, the nav may collapse to a single back-link to `/` (decision deferred).
- **Lower-right gradient**: fixed, ambient, breathing.
- **Grain**: fixed, faint, behind everything.

### Routes (current)

- `/` — homepage, all sections
- `/arion/hypothesis` — the ARION hypothesis paper, if hosted on site (otherwise this links to arXiv)
- `/notes/[slug]` — full text of each Notes essay. Current slugs:
  - `/notes/on-language-models`
  - `/notes/on-writing-in-a-repository`
  - `/notes/on-being-wrong-about-cosmology`
  - `/notes/on-the-alien-internet-dump`

### Routes (future, as practice grows)

When a work ages out of current status, its full essay moves to:
- `/works/confabulating-mind`
- `/works/[future-slug]`

The homepage keeps a compressed entry for that work, linking to the full URL.

When a new Notes essay is published, it joins the homepage list (in thematic position, not strictly chronological) and gets its own `/notes/[slug]` page.

---

## 4. Sections in detail

### 4.1 Opening viewport

Near-empty. Studio name (top-left masthead) and nav (top-right) are visible. The lower-right UV gradient is already present.

In the body, centered or left-aligned, well below the masthead:

```
An art studio.
Los Angeles, 2025–.
```

Serif italic, 16px, `--fg-quiet`. That's it. The visitor scrolls.

The opening viewport should be roughly 60vh of empty space before the first work begins. Possibly less on mobile; should never feel like a hero.

### 4.2 Confabulating Mind

Title: serif, 48–56px. Year/medium line in mono below: `2025 — language model, pigment on canvas, chat interface`.

Then the essay. Body in serif, max-width ~640px, left-aligned (not justified), generous line-height. Section breaks within the essay are typographic only (4em vertical space, possibly a centered `· · ·` or just empty space).

Final paragraph carries the textstring physics effect. No tutorial. The paragraph reads as text until grabbed.

### 4.3 Conspiracy installation

Title in serif (working title, possibly bracketed). Year line in mono: `in development — installation, two language models in continuous dialogue`.

Two short paragraphs. No link out. The absence of a link, in contrast to the other entries, marks the work as forthcoming.

### 4.4 ARION

Title in serif. Year/medium line in mono: `2025– — research initiative, hypothesis paper`.

One paragraph of orientation. Link in mono at the end: `Read the hypothesis →` going to either `/arion/hypothesis` or the arXiv URL when published.

### 4.5 Notes

A section that gathers the studio's writing. Sits between ARION and the Tools break.

**Section heading.** `NOTES` in mono, 13px, uppercase, letter-spaced 0.1em, `--fg-quiet`. Same treatment as `TOOLS` and `ABOUT` headings — the three short-text section headings on the page form a small typographic family.

**No horizontal rule before this section.** The horizontal rule is reserved for the boundary between art-and-writing (above) and software-tools (below). Notes belong to the upper portion. A typographic vertical break only — same as between work entries.

**Homepage entries.** Each Notes entry is rendered as a compressed card on the homepage. Order is thematic (not strictly chronological): foundational stance → methodology → retrospective → forward speculation. As of v1, the order is:

1. *How I Learned to Stop Being Ignorant About Language Models and Start Studying Them* — `/notes/on-language-models`
2. *On Writing in a Repository* — `/notes/on-writing-in-a-repository`
3. *On Being Wrong About Cosmology* — `/notes/on-being-wrong-about-cosmology`
4. *On the Alien Internet Dump* — `/notes/on-the-alien-internet-dump`

**Compressed card format.** Each card has four parts:

- Title in serif, 28–32px (smaller than work titles, larger than body). Left-aligned. Slightly tighter line-height for the longer-titled essays (the language-models one has eleven words and wraps to two lines).
- Year/medium line in mono, 13px, `--fg-quiet`. Format: `YYYY — essay`.
- One-sentence orientation in serif body size, `--fg`. Two lines maximum.
- Link line in mono, 13px, `--fg-quiet` by default, `--uv-bright` on hover. Format: `Read →`. The arrow points right (internal link, to a page within the studio site) — distinct from the `↗` used in the Tools list (external).

Each entry is roughly 4–6em tall on desktop, with 3em vertical space between entries.

**Full essay pages.** At each `/notes/[slug]` URL, the full essay renders as a single-column reading page. Same masthead, gradient, grain as the homepage. The persistent navigation may either (a) collapse to a single back-link to `/`, or (b) remain the homepage's full nav with the *Notes* section anchor highlighted. Decide during implementation; lean toward (a) for the cleaner reading experience.

The full essay page uses the same typography as the *Confabulating Mind* essay on the homepage: serif body, max-width ~640px, generous line-height, typographic `· · ·` breaks instead of headers. Title at the top in serif, year/medium in mono below.

No textstring physics effect on Notes essays. That effect is reserved for *Confabulating Mind*'s closing paragraph alone.

### 4.6 Break

A typographic break between art-and-writing (above: works + Notes) and tools (below). Single horizontal rule in `--fg-faint`, 1px, content-width. Followed by `Tools` heading in mono, 13px, uppercase, letter-spaced.

### 4.7 Tools

A list. Each entry one line, mono, 15px:

```
Send Video      — video sharing for filmmakers, 2025      ↗
Deconfabulator  — stream-of-consciousness to structured text, 2025  ↗
PenPath         — image-to-plotter-path conversion, 2024  ↗
SignLock        — encrypted consent management, 2024      ↗
```

Each entry's title and arrow link to the project's external site or App Store listing. The arrow `↗` indicates external link. Padding between entries is 1.5em.

Optionally: each entry's description fades to `--fg-quiet` while the title stays `--fg`. This creates a slight typographic hierarchy within the line without splitting it.

### 4.8 About

Short. Two or three paragraphs in serif, body size. First person. Trajectory: documentary background, into 3D and software, into ML as artistic medium. Ends with a contact email in mono, on its own line.

### 4.9 Footer

One line of mono, 12px, `--fg-faint`, centered or left-aligned:

```
XAUMI MEDIA LLC · Los Angeles, California · 2025
```

Below the footer, no further content. The page ends.

---

## 5. Interaction

### Default state
- All links: `--fg`, no underline.
- Nav items: `--fg-quiet`, no underline.
- The current section in nav: `--uv-bright`.

### Hover (desktop only)
- Links: smooth transition (200ms) to `--uv-bright`. No underline.
- Nav items: `--fg`. The current section stays `--uv-bright`.
- Tools list arrows: rotate 45deg or shift slightly to indicate external destination.

### Scroll behavior
- The masthead `XAUMI` interpolates its color from `--fg` (top of page) to `--fg` mixed with ~20% `--uv-bright` (bottom of page). Smooth, continuous, tied to scroll progress.
- The lower-right gradient is unaffected by scroll (fixed, ambient).
- The current section indicator in the nav updates as the visitor scrolls.

### Textstring effect
- Active on the final paragraph of *Confabulating Mind* only.
- All devices, all viewports.
- No tutorial, no marker, no `DRAG ME` indicator.
- Implementation: physics-based simulation. The last 8–12 characters of the paragraph (the tail "…what I am hoping for." — exact range to be tuned) become draggable nodes connected by spring constraints. Touch and mouse both supported. Letters return to their resting position when released, with damping.
- Reference: https://pushmatrix.github.io/textstring/

---

## 6. Technical constraints

### Performance
- The site is small. Everything should be fast.
- Fonts: subset to the characters actually used; preload.
- Grain: a single small PNG tiled, or an inline SVG filter.
- Gradient: pure CSS, GPU-composited.
- Textstring: lazy-loaded. Only initialized when the relevant paragraph enters the viewport.
- No images on the page at all in v1. No image optimization concerns.

### Accessibility
- The textstring effect must not trap keyboard users. The paragraph's text content is intact in the DOM and readable by screen readers; the effect is layered on top.
- Color contrast: white on `#0A0A0F` is well above WCAG AA. The UV accent color on the dark base also passes.
- `prefers-reduced-motion`: disables the gradient breathing, the masthead hue drift, and the textstring effect (the paragraph renders as plain text). The base color drift is small enough to leave alone.

### Responsive
- Single column at all viewport widths. The site does not have a desktop layout vs. mobile layout; it has one layout that scales.
- On mobile, the persistent top-right nav becomes a small button that expands to the section list. Or, alternatively, the nav is hidden on mobile and the visitor scrolls. Decide during implementation; my lean is hide-on-mobile, since the site is short enough to scroll.
- The masthead remains top-left at all sizes.
- Margins tighten on mobile but the typographic system stays the same.

### Browser support
- Modern evergreen browsers only. Last 2 versions of Safari, Chrome, Firefox, Edge. iOS Safari and Chrome Android.
- No legacy support, no IE, no fallback for browsers that don't support CSS custom properties or `radial-gradient`.

---

## 7. What the site is not

To preserve the register, the site does not have:

- Hero CTAs, "let's work together" buttons, or any commercial framing.
- A services list, capabilities grid, or skills section.
- Tech stack badges or "built with" attributions.
- Testimonials, client logos, or "trusted by" sections.
- A blog with SEO posts. (If a writing section is added later, it's an essays section, not a blog.)
- Newsletter signup popups, cookie banners (use a privacy-respecting analytics setup that doesn't require one), or any modal interruption.
- Images of the artworks. Anywhere. Even tiny. Even abstracted.
- Open Graph images that depict the work. The OG image is typographic — the studio name, possibly the work title — on the dark base. A visitor sharing the site in a Slack or in a tweet should see a piece of typography, not a piece of the canvas.
- A loading screen with the studio's logo. The site loads fast enough that no loading state is needed.
- Any element that exists for SEO rather than for the visitor.

---

## 8. Growth plan

When the next major work begins:

1. Confabulating Mind's full essay moves to `/works/confabulating-mind`.
2. On the homepage, Confabulating Mind compresses to: title, year, medium line, two or three lines of description, link to its full URL.
3. The new work takes the top slot, with its full essay inline.
4. The conspiracy installation, when realized, follows the same compression-or-promotion logic.

The homepage should never have more than one full essay at a time. Everything else is compressed.

When a new Notes essay is written:

1. The full text goes at `/notes/[slug]`.
2. A new compressed card joins the homepage Notes section. Position is thematic, not strictly chronological — placement reflects what the essay does (foundational stance, methodology, retrospective, speculation, or a new mode if one emerges).
3. As the section grows, older entries can either remain in the homepage list or move to a `/notes` index page with the homepage showing only the most recent few. Don't restructure preemptively. Cross that bridge when the homepage Notes list reaches ~8 entries.

When a tool is shut down or replaced, it stays in the tools list with its year line marking the end (`2024–2025` rather than just `2024`), or it moves to a small `Past tools` sub-list below the active ones. We don't have to decide that now.

---

## 9. Decisions deferred

- Final typeface choices (paid faces require licensing decisions).
- Exact length of the textstring-affected character range in the final paragraph.
- Whether to host the ARION paper on-site or link to arXiv.
- Mobile nav: hide entirely vs. expandable button.
- Whether to add a hover-activated detail to any section beyond Confabulating Mind's last paragraph (current answer: no, but worth revisiting once we see the site running).
- Notes nav behavior on `/notes/[slug]` pages: collapsed back-link vs. full nav with anchor highlighting (lean toward collapsed back-link).
- When the Notes list reaches ~8 entries: keep on homepage or move to `/notes` index page with recent-few preview on homepage.

These are deliberately open. The spec doesn't need to close them now.
