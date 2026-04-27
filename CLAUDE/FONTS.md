# FONTS

How to provide paid fonts to the XAUMI site.

The site is built with two type families:

- a **serif** for prose, essay body, work titles, the orientation line, and the about section
- a **mono** for metadata, the masthead, navigation, the tools list, the footer, year/medium lines, and any technical asides

Until paid licenses are in place we ship free fallbacks (see *Current state* below). When you have the paid faces, drop them in as described and the site picks them up — no code change needed beyond enabling the loader file.

-----

## Current state (free fallbacks, in use today)

| Role  | Face                | Source                      | Loaded via               |
| :---- | :------------------ | :-------------------------- | :----------------------- |
| Serif | **Source Serif 4**  | Google Fonts / Adobe Fonts  | `next/font/google`       |
| Mono  | **Geist Mono**      | Google Fonts (by Vercel)    | `next/font/google`       |

Both are subset to Latin + the punctuation we actually use (em-dash `—`, middot `·`, north-east arrow `↗`, ellipsis `…`, smart quotes `“ ” ‘ ’`).

CSS variables exposed on `<html>`:

- `--font-serif` — applied to `<body>`, prose blocks, work titles
- `--font-mono`  — applied to masthead, nav, tools list, metadata, footer

The fallback stack in each variable is `… , Georgia, serif` and `… , ui-monospace, monospace` respectively, so layout is stable even if a font fails to load.

-----

## Recommended paid pairing

These are the faces named in `SPEC.md §2`. They are the target — once licensed they replace the free fallbacks above.

### Serif — Editorial New

- **Foundry:** ABC Dinamo
- **Where to buy:** <https://abcdinamo.com/typefaces/editorial>
- **License needed:** *Web* license (for self-hosted web embedding). Choose the bandwidth/pageviews tier that fits XAUMI's projected traffic. The smallest tier is sufficient for a studio site.
- **What to download:** the *Web* package. Dinamo delivers a `.zip` containing per-weight `.woff2` and `.woff` files.

#### Alternative serif (also paid)

- **GT Sectra** — Grilli Type — <https://www.grillitype.com/typeface/gt-sectra>
- Same instructions: buy the Web license, take the `.woff2` files.

### Mono — Berkeley Mono

- **Foundry:** Berkeley Graphics (US Graphics Company)
- **Where to buy:** <https://berkeleygraphics.com/typefaces/berkeley-mono/>
- **License needed:** *Personal* or *Studio* license depending on entity. For XAUMI Media LLC commercial use, the *Studio* (commercial) tier is correct.
- **What to download:** Berkeley delivers a `.zip` with `.otf`, `.ttf`, `.woff`, and `.woff2`. We only need the `.woff2`.

-----

## File formats

We need **`.woff2` only**. It's the smallest, it's universally supported in every browser this site targets (modern evergreen, last 2 versions), and avoiding multiple formats keeps the loading code simple.

If a foundry only supplies `.otf` / `.ttf`, convert to `.woff2` before dropping in. Either:

- run them through <https://transfonter.org/> (web converter, no install) — output `WOFF2`, leave subsetting/hinting at default, *do not* let it autoconvert weights into a single file; keep one file per weight; or
- use the `woff2_compress` CLI (`brew install woff2`).

-----

## Weights we use

The smallest set that covers the site:

| Family         | Weights      | Italic? |
| :------------- | :----------- | :------ |
| Editorial New  | 400, 500     | 400 italic (used in the orientation line "*An art studio. Los Angeles, 2025–.*") |
| Berkeley Mono  | 400, 500     | none    |

If a license tier bundles more weights, that's fine — we just won't load them. *Do not* drop in 6+ weights "for flexibility"; each one is a separate network request and a measurable byte cost.

-----

## Where to put the files

Place the `.woff2` files under `public/fonts/`, named exactly as below. The font loader reads these paths verbatim — typos here mean fonts don't load.

```
public/fonts/
├── editorial-new-regular.woff2          ← Editorial New, 400, upright
├── editorial-new-italic.woff2           ← Editorial New, 400, italic
├── editorial-new-medium.woff2           ← Editorial New, 500, upright
├── berkeley-mono-regular.woff2          ← Berkeley Mono, 400, upright
└── berkeley-mono-medium.woff2           ← Berkeley Mono, 500, upright
```

If your downloaded files are named differently (e.g. `ABCEditorialNew-Regular.woff2`), rename them — don't symlink, don't add aliases in code.

-----

## Switching the site to the paid fonts

Once the files are in `public/fonts/`, tell me (or open a PR) and I'll:

1. Replace the `next/font/google` calls in `src/app/layout.tsx` with `next/font/local` declarations pointing at `/public/fonts/*.woff2`.
2. Update the CSS variable fallback stacks so Editorial New / Berkeley Mono are first, free fallbacks remain after.
3. Verify with Lighthouse that LCP and CLS don't regress (font swap should be invisible).
4. Remove the now-unused Google font imports.

The change is ~15 lines in one file. The visual effect is that paragraphs get a touch more character — Editorial New has a warmer, more drawn feel than Source Serif, and Berkeley Mono has more presence at small sizes than Geist Mono.

-----

## Licensing notes (worth keeping in mind)

- Web licenses cap **monthly pageviews**. Note your foundry's tier limits and re-check yearly. Studio sites rarely hit them, but keep the receipt and the tier on file in case Dinamo or Berkeley audit.
- **Do not** put the `.woff2` files in a public GitHub repo if the license forbids redistribution. Both Dinamo and Berkeley permit self-hosting on the licensee's domain but *not* re-publication. If this repo is public, font files must be either (a) git-ignored and uploaded to the production environment separately, or (b) the repo must be private. Decide before committing the files — *do not* add the binaries first and then realize.
- Keep a copy of each license PDF/email alongside the font files (e.g. `public/fonts/_LICENSES/`, git-ignored). One day someone will ask.

-----

## Summary checklist

When you're ready to move off the free fallbacks:

- [ ] Buy Editorial New (Web license) from ABC Dinamo
- [ ] Buy Berkeley Mono (Studio license) from Berkeley Graphics
- [ ] Extract `.woff2` files (or convert from `.otf` if needed)
- [ ] Rename to the exact filenames in *Where to put the files* above
- [ ] Drop into `public/fonts/`
- [ ] Confirm whether this repo is or will be public — and if so, git-ignore the font files
- [ ] Tell me; I'll switch the loader and verify

Until those steps are done, the site renders with Source Serif 4 + Geist Mono. It still reads well — the spec deliberately allows this.
