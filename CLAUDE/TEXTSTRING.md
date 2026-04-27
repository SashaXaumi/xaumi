# TEXTSTRING

Reference notes on the textstring effect referenced in `SPEC.md §5` and `BUILD.md §4 / Phase 4`. Captured here so implementation has a stable source of truth and we don't re-research it.

-----

## What it is

A physics effect where the characters of a passage of text behave as if connected by an inextensible string. At rest the text reads normally. When the visitor grabs a character with mouse or touch and pulls it, the string yields — adjacent characters follow, and the pull propagates back through the text, peeling letters off their resting positions in sequence. Released characters fall under gravity, swing on their springs, and settle.

The reference implementation is the Pushmatrix demo:

- **Demo:** <https://pushmatrix.github.io/textstring/>
- **Source:** <https://github.com/pushmatrix/textstring>

## Licensing

The reference repository **has no LICENSE file and no README** (4 commits, last activity old). Under default copyright we **do not** have permission to copy, vendor, or redistribute its code. Therefore:

- We **clean-room reimplement** the effect based on the technique below.
- We **do not** vendor `pretext.js` or `index.html` from that repo.
- We **may** name the demo as inspiration in a code comment, but we do not copy code.

The technique itself (Verlet integration + distance constraints + gravity + drag) is textbook — Thomas Jakobsen's *Advanced Character Physics* (2001) describes the entire algorithm. We're free to use it.

-----

## How the reference demo works (technique only)

The demo is ~300 lines of vanilla JS. The core ideas, in order of importance for our reimplementation:

### 1. Each grapheme becomes a positioned span

The text is split into graphemes with `Intl.Segmenter`, and each grapheme becomes a `<span>` absolutely positioned via `transform: translate(x, y)`. Movement is GPU-composited — no layout thrash.

Locked spans get `pointer-events: none`. Unlocked (draggable) spans get `pointer-events: auto`, `cursor: grab`, `touch-action: none`.

### 2. Layout is computed up front

Before physics starts, the demo word-wraps the text at the container width (greedy: keep adding graphemes until the next word would overflow, then break). It records each grapheme's `(x, y)` rest position and natural width.

This rest position is the spring anchor: locked letters stay there, unlocked letters return toward there once the spring relaxes (modulated by gravity).

On window resize the rest positions are recomputed; locked letters snap to the new positions, unlocked letters keep their current physical position but get new rest targets.

### 3. Verlet integration

For each unlocked letter, every fixed timestep:

```
vx = (x - px) * DAMPING
vy = (y - py) * DAMPING
px = x
py = y
x += vx
y += vy + GRAVITY
```

No explicit velocity field. Velocity is implied by `(current - previous)`, so dragging a letter (which sets `x` and `y` directly while also setting `px = x, py = y`) gives it zero velocity, and releasing it lets gravity + neighbors take over naturally.

### 4. Distance constraints (the "string")

Adjacent letters in the chain are connected by a fixed-length spring. After integration, the simulator iterates a constraint solver — for each adjacent pair, measure the current distance, and if it differs from the rest length, push the two endpoints toward/away along their connecting axis until the distance matches.

The standard Jakobsen rule:

```
d = |b - a|
diff = (d - rest) / d
a += (b - a) * diff * 0.5     // if both free
b -= (b - a) * diff * 0.5
```

If one endpoint is fixed (locked or being dragged), the other absorbs the full correction. **12 iterations per step** is enough for the chain to feel taut without rubber-banding.

### 5. Unlock propagation

This is the trick that makes it feel alive. As soon as the user pulls a letter past `restLength + UNLOCK_THRESHOLD` away from its neighbor, the previously-locked neighbor *also* unlocks. The pull travels back through the chain one neighbor at a time. The visible result: the user grabs the last letter, and the whole tail of the paragraph slowly peels off the line and dangles.

### 6. Letter-letter collision

Each letter is treated as a small disc (radius 7 px in the demo). When two non-locked, non-adjacent letters' centers are closer than `2 * radius`, they're pushed apart. This prevents letters piling on top of each other and gives the dangling tail visual depth.

### 7. Boundaries

If a letter's position leaves the viewport, it's clamped back and its previous-position is shifted by `(current - previous) * bounce` — a classic "reverse the velocity at 40% energy" bounce.

### 8. Fixed timestep

Simulation runs on a fixed dt (1/120s) inside `requestAnimationFrame`, with an accumulator that may run multiple sim steps per render. Capped at 4 steps per frame to avoid the spiral of death on slow tabs. Display refresh rate (60Hz, 120Hz, 144Hz) doesn't change physics behavior.

### 9. Multitouch via Pointer Events

Each pointerId maps to a dragged letter index in a `Map`. Two fingers can hold two letters simultaneously. `setPointerCapture` keeps the drag attached to the right letter even if the finger leaves the span.

-----

## Reference constants (from the demo, as a starting point)

| Constant            | Demo value | What it controls                                        |
| :------------------ | :--------- | :------------------------------------------------------ |
| `CONSTRAINT_DIST`   | `1.2`      | Rest length = `1.2 * naturalSpacing`. Higher = looser.  |
| `UNLOCK_THRESHOLD`  | `1` px     | Stretch beyond rest before next neighbor unlocks.       |
| `ITERATIONS`        | `12`       | Constraint solver iterations per sim step.              |
| `DAMPING`           | `0.97`     | Velocity preservation per step. Lower = more friction.  |
| `GRAVITY`           | `0.15`     | Constant downward acceleration per step.                |
| `RADIUS`            | `7` px     | Letter-collision disc radius.                           |
| `BOUNCE`            | `0.4`      | Boundary collision elasticity.                          |
| `FIXED_DT`          | `1/120` s  | Physics timestep.                                       |
| `MAX_STEPS`         | `4`        | Per-frame physics step cap.                             |
| Initial unlocked N  | `6`        | How many trailing letters are pre-unlocked at start.    |

Treat these as defaults. Tune by feel during implementation.

-----

## Adaptations for the XAUMI site

Specific deviations from the reference for our use:

### Paragraph integration

Spec wants the effect on the **last ~38 characters** of *Confabulating Mind*'s final paragraph (around *"That, at least, is what I am hoping for."*). Approach:

- The **whole paragraph** is rendered as letter-spans (not just the tail). All but the last 38 are `locked: true` so they sit at their layout positions and are visually indistinguishable from inline text.
- The unlock-propagation rule means a visitor who pulls the unlocked tail will progressively unlock characters back into the rest of the paragraph — exactly the "the paragraph keeps yielding" effect we want.
- Above and below the paragraph, the rest of the essay is plain HTML. Only the final paragraph is a physics layer.

### No tutorial, no marker

Spec says no DRAG ME image, no underline, no tooltip. Implementation:

- Skip the `drag.png` cue and the keyboard `F` shortcut from the demo.
- Skip the auto-unravel feature entirely.
- The unlocked letters get `cursor: grab` only on `:hover` so desktop visitors discover the effect, but no decorations on touch devices.

### Initial unlocked count

Use **38** instead of **6**. This is the entire affected span — characters 0 through `length - 38` start `locked`, the rest start `unlocked`. The exact number is tunable in code; spec defers it.

### No `pretext.js` dependency

The reference uses `pretext.js` (a 77KB Unicode segmentation + bidi library) only to compute zig-zag line ordering. We are LTR Latin only and don't need zig-zag (we pull only the tail, not letters mid-paragraph), so:

- Use `Intl.Segmenter` directly for grapheme splitting (already a browser primitive, zero bytes).
- Roll a small greedy word-wrap (~25 lines) using canvas `measureText`.
- Skip `pretext.js` entirely.

Total simulation + layout code budget: under **300 lines** of TypeScript.

### `prefers-reduced-motion`

Disable the effect entirely. Render the paragraph as a single `<p>` of plain text. No spans, no rAF loop, no listeners. The reduced-motion check happens at component mount; if it changes mid-session, do not hot-swap.

### `touch-action`

The reference puts `touch-action: none` on `<body>`, which would break page scrolling for us. Apply it **only** to `.letter.draggable` spans. The page must still scroll under finger drags that don't start on a draggable letter.

### Accessibility

The paragraph's text content must remain readable to screen readers. Approach: render the original paragraph text into an `aria-label` on the container, or include a visually-hidden `<p>` with the same text. The letter spans themselves are `aria-hidden="true"` so screen readers don't read them as 38 separate words.

### Lazy load

The component is `next/dynamic({ ssr: false })` and only loads when the *Confabulating Mind* section approaches the viewport (`IntersectionObserver`, 200px rootMargin). Until then the paragraph renders server-side as plain text.

-----

## Implementation outline

When Phase 4 begins:

1. **`lib/textstring/segmenter.ts`** — wraps `Intl.Segmenter` to split a string into graphemes. ~10 lines.
2. **`lib/textstring/layout.ts`** — given text + max width + font metrics (canvas measureText), returns `{ x, y, width }[]` rest positions. ~40 lines.
3. **`lib/textstring/physics.ts`** — pure simulator: takes `letters[]` with `{ x, y, px, py, ox, oy, locked, w }`, runs one step (verlet, constraints, collision, boundary). ~80 lines.
4. **`components/TextString.tsx`** — React component: mount letter spans, run rAF loop, attach Pointer Events, handle resize, handle reduced-motion. ~120 lines.
5. **`components/ConfabulatingMind.tsx`** — composes the essay; the final paragraph is wrapped in `<TextString>{lastParagraph}</TextString>`.

Test on:

- Desktop (Chrome, Safari, Firefox) with mouse drag.
- iPad/iPhone Safari with single touch and two-finger touch.
- Android Chrome with touch.
- Slow CPU throttling (DevTools 4x) — confirm fixed-timestep keeps physics stable.
- `prefers-reduced-motion: reduce` — confirm fallback to plain text.

-----

## What "feels right" in tuning

Subjective notes on what the reference demo gets right and what to preserve:

- **Stillness before contact.** At rest, the paragraph reads as text. No micro-jitter. Locked letters do not run physics.
- **First grab is gentle.** Pulling one letter slightly should bend the chain visibly without dragging neighbors several pixels.
- **Pulling far cascades.** Pulling 30+ pixels should noticeably unlock 2–4 more neighbors. The cascade rate is set by `UNLOCK_THRESHOLD`.
- **Release is settled, not bouncy.** With `DAMPING = 0.97`, release-and-watch dampens to rest in about 2 seconds. Avoid `< 0.95` (too floppy) and `> 0.99` (perpetual swinging).
- **Letters don't pile up.** Collision keeps them readable as individual glyphs even when piled at the bottom of the viewport.
- **Tail returns home eventually.** A locked-end + dangling-tail equilibrium is a hanging chain ("catenary"). When the user releases, the chain finds catenary, then sits there. The eye accepts this as "the effect is finished" without animation explicitly resetting anything.

If after implementation the feel is off, the four constants to tune in order are: `CONSTRAINT_DIST` (looser/tighter chain), `GRAVITY` (heavier/lighter), `DAMPING` (more/less swing), `UNLOCK_THRESHOLD` (faster/slower cascade).
