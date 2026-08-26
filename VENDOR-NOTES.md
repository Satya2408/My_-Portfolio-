# Vendor notes

Everything under `src/components/reactbits/` comes from [React Bits](https://reactbits.dev).
The components are copied into this repo rather than installed, because most of
them needed correctness or accessibility changes to work on a real page. Keeping
the source here means those changes are visible in review and survive an
`npm install`.

Two conventions make the diffs findable:

- **`PATCH:`** in a `.jsx` file marks a change to vendor logic. The comment at
  that line says what the stock code did and why it was wrong here.
- **`FIX:`** in [`src/styles/reactbits-overrides.css`](src/styles/reactbits-overrides.css)
  marks a change to vendor CSS. Nothing edits the vendor stylesheets in place;
  the overrides sheet is loaded last (see the import order in
  [`src/main.jsx`](src/main.jsx)) and wins by cascade.

Line numbers below point into the `.jsx` files, where the surrounding comment has
the full reasoning. CSS changes are cited by selector instead, since line numbers
in the overrides sheet move every time a rule is added.

Anything not listed below is byte-for-byte upstream.

---

## GhostCursor — the pointer trail

[`src/components/reactbits/GhostCursor.jsx`](src/components/reactbits/GhostCursor.jsx)

| Line | Change |
| --- | --- |
| 9 | The unpremultiply shader definition is hoisted to module scope. |
| 53 | New `global` prop — viewport mode. |
| 227 | `global` mode measures and listens against the viewport, not the parent. |
| 236 | `global` mode does not rewrite the parent's `position`. |
| 313 | The unpremultiply pass is constructed per effect run. |
| 458 | The pointer is released on window blur and tab hide. |

**Two real bugs.**

The stock component builds its unpremultiply `ShaderPass` inside
`useMemo(() => new ShaderPass(...), [])` and hands that one instance to every run
of the main effect. The cleanup calls `composer.dispose()`, which disposes each
attached pass — so the second run of the effect (any prop change, any Strict Mode
remount) reattaches a pass whose material and fullscreen quad are already
destroyed, and the trail renders premultiplied. Constructing the pass per run
fixes it, and moving the plain shader object to module scope keeps the
per-run allocation to just the wrapper.

The pointer was never released when the page lost the pointer without a
`pointerleave` — alt-tab, a background tab, a window blur mid-movement.
`pointerActive` stayed true, so the render loop never reached its own park
condition and a hidden tab kept a WebGL context spinning. `blur` and
`visibilitychange` now run the same release path as a real leave.

**Why `global` exists.** Stock GhostCursor is a bounded decoration: it sizes
itself to its parent element and attaches its pointer listeners to that parent.
This site uses it as the page cursor, inside a `pointer-events: none` host that
covers the viewport — which would have received no events at all, and would have
measured whatever box its parent happened to have. In `global` mode the rect
comes from the host's own (fixed) box, the pointer comes from `window`, and
enter/leave come from `document.documentElement`. It also skips the
`position: relative` the stock code writes onto its parent, since a fixed host
does not need a positioned ancestor, and skips the `ResizeObserver` on the
parent, since a fixed host's box tracks the viewport instead.

**CSS** (`.ghost-cursor`): the host is `position: fixed`
— not cosmetic, it is what makes the shader's coordinates line up with the real
cursor — and `mix-blend-mode: screen` is set on the host rather than passed to
the component as `mixBlendMode`. A blend on the canvas is trapped inside the
host's stacking context (fixed + `z-index`) and never reaches the page. `screen`
specifically, because it can only add light: the trail cannot darken the
light-on-dark body copy it passes over.

## TextType — the typed role line in the hero

[`src/components/reactbits/TextType.jsx`](src/components/reactbits/TextType.jsx)

| Line | Change |
| --- | --- |
| 24 | New `active` prop — an external freeze. |
| 42 | One guarded `currentText` lookup replaces three direct index reads. |
| 59 | `onSentenceComplete` is held in a ref. |
| 69 | The visibility observer is unconditional and bidirectional. |
| 107 | The caret's blink tween is killed on cleanup. |

**Three real bugs.**

The caret-blink effect creates an infinite yoyo tween and returns nothing, so
every re-run stacks another one on the same element. They fight over `opacity`
forever and none of them can be stopped. Now killed, with `opacity` cleared.

`textArray[currentTextIndex]` was indexed directly in three places, one of them a
`.length` read during render. An empty array — or a shortened one arriving while
the index still points past its new end — throws.

`onSentenceComplete` sits in the typing effect's dependency array, so passing it
the normal way (an inline arrow at the call site) changed its identity on every
render, restarted the effect, cleared the pending timeout, and stalled the
animation. The ref breaks that loop.

**Two behavioural changes.** `active` lets the site's Pause motion button stop
the typing where it stands; flipping it back resumes mid-word. And the
`IntersectionObserver` — which upstream only ever sets `isVisible` to `true`, and
only when `startOnVisible` is passed — now runs always and tracks both
directions, so a typewriter scrolled off-screen stops re-rendering its subtree
every few tens of milliseconds for something nobody can see.

## ScrollReveal — the About statement and every section lead

[`src/components/reactbits/ScrollReveal.jsx`](src/components/reactbits/ScrollReveal.jsx)

| Line | Change |
| --- | --- |
| 20 | New `as` and `animate` props. |
| 43 | Reduced-motion path: nothing registered, no from-state applied. |
| 54 | Tweens are collected so cleanup can be scoped. |
| 57 | The rotation trigger is skipped when `baseRotation` is 0. |
| 123 | Instance-scoped cleanup replaces global `ScrollTrigger` teardown. |
| 152 | The wrapper tag is caller-controlled. |

**The serious one.** Stock cleanup calls `ScrollTrigger.getAll().kill()`, which
kills *every* ScrollTrigger on the page — including the ones belonging to other
components, and other instances of this one. Unmounting a single reveal would
silently break the rest. Cleanup now kills only the tweens and triggers this
instance created.

**Invalid markup.** The stock component hardcodes an `<h2>` wrapping a `<p>`,
which is not valid HTML and puts a heading into the outline for every paragraph
that happens to use the effect. The tag is now the caller's choice.

**Reduced motion.** Upstream applies the from-state (near-zero opacity, blur,
rotation) before checking anything, so a reduced-motion visitor who never
triggers the scroll animation is left reading invisible text. The guard runs
first and renders plain text.

**No-op rotation.** A ScrollTrigger scrubbing 0deg to 0deg still costs a
scroll-position callback on every frame. Callers that want only the word reveal —
a short paragraph under a heading, where a tilt reads as a layout bug — no longer
pay for it.

**CSS** (`.scroll-reveal`, `.scroll-reveal-text`): the stock 20px block margin is
dropped in favour of the section rhythm, and the stock font clamp — which tops
out at 3rem — is brought down so the About statement sits between the section
title and body copy instead of reading as a second headline. Section leads take
it down further, to plain body copy, in
[`src/components/Section.css`](src/components/Section.css): near-headline type
under every `<h2>` would flatten the hierarchy.

## StaggeredMenu — the mobile navigation panel

[`src/components/reactbits/StaggeredMenu.jsx`](src/components/reactbits/StaggeredMenu.jsx)

| Line | Change |
| --- | --- |
| 353 | Escape dismisses the panel and returns focus to the toggle. |
| 421 | `inert` on the panel while closed. |
| 441 | In-page anchors dismiss the panel. |

Three accessibility gaps. The panel had no Escape handler, so keyboard users
could open it and not get out. It used `aria-hidden` alone while closed, which
hides it from assistive tech but leaves its links in the tab order — Tab from the
top of the page walked into an invisible menu. And its links did nothing to the
panel's own state, so tapping a section anchor scrolled the page behind a menu
that stayed open over it.

**CSS** (`.staggered-menu-wrapper.fixed-wrapper`, `.staggered-menu-panel`,
`.sm-panel-item`): `100vw`/`100vh` become
`100%`/`100dvh` — `100vw` includes the classic scrollbar gutter and causes
horizontal overflow, and `100vh` is the wrong height on mobile browsers with
retracting chrome. `overscroll-behavior: contain` stops a flick past the panel's
scroll end from chaining to the page behind it. And the stock fixed `3.5rem`
panel-item size overflows a 360px screen on the longest label, so it is fluid.

## GooeyNav — the desktop navigation

[`src/components/reactbits/GooeyNav.jsx`](src/components/reactbits/GooeyNav.jsx)

| Line | Change |
| --- | --- |
| 13 | Optional controlled `activeIndex`. |
| 23 | The controlled index is mirrored into local state. |

Stock GooeyNav owns its own highlight and only moves it on click, so it cannot
follow the page. The new optional prop lets the site's IntersectionObserver
scroll-spy drive it. Omit the prop and the component behaves exactly as before.
Scroll-driven changes slide the pill without firing the particle burst — bursts
stay reserved for real clicks.

**CSS** (the `.gooey-nav-container` block): type, spacing and colour move onto
the design tokens, a `:focus-within:has(:focus-visible)` rule gives the nav a
visible keyboard focus ring (the stock CSS has none), and the goo filter is
defused.

That last one is the real bug. `.effect.filter::before` paints an opaque black
rectangle 75px larger than the pill in every direction, and
`mix-blend-mode: lighten` on its parent is supposed to erase it. Blending only
erases black when there is an opaque backdrop to lighten *against* — and here the
nearest stacking-context ancestor is the fixed site header, which is transparent
over the hero. A transparent backdrop makes the blend a no-op, so the plate
paints: a dark rounded slab bleeding out of the nav into the top-left of the hero
(blur + contrast(100) is what rounds its corners). The component's own demo page
is black, which is the only reason it is invisible there.

Removing the plate necessarily removes the contrast slam that merges the
particles into the pill, so the burst is re-tuned as soft lights. Nothing is lost
from the navigation itself: the stock `li.active::after` draws the pill and
`li.active` swaps the label colour, both independent of the filter layer. The
filter layer's own morph pill and its duplicated text label are switched off as
redundant — the text copy in particular is real text in the DOM, so a screen
reader announced the active section twice.

## Hyperspeed — the full-page WebGL backdrop

[`src/components/reactbits/Hyperspeed.jsx`](src/components/reactbits/Hyperspeed.jsx)

| Line | Change |
| --- | --- |
| 494 | `init()` bails if the component unmounted while assets were loading. |

`loadAssets().then(this.init)` is fire-and-forget, so unmounting inside that
window — a quick tab switch, the Pause motion button, the reduced-motion branch
flipping — runs `dispose()` first. That calls `renderer.forceContextLoss()`, and
the first thing `initPasses()` does is `composer.addPass()`, which reads
`renderer.getContext().getContextAttributes().alpha` on a context that is now
null. The result is an unhandled `Cannot read properties of null (reading
'alpha')` in the console, and a half-initialised scene nobody will ever see. One
line, at the top of `init()`.

**CSS** (`#lights`): one line — `pointer-events: none`, since
the backdrop covers the entire page and must not swallow a click. Everything else
about its placement lives in
[`HyperspeedBackdrop`](src/components/HyperspeedBackdrop.jsx), which wraps the
vendor's `#lights` element in the positioned ancestor its stylesheet assumes: a
fixed, viewport-sized, `z-index: 0` layer with page content above it at
`z-index: 1`. `z-index: -1` would have been the obvious choice for the backdrop
and is wrong — the body's own background paints later in the painting order and
would cover it.

## BorderGlow — the project cards

[`src/components/reactbits/BorderGlow.jsx`](src/components/reactbits/BorderGlow.jsx)
is unmodified.

**CSS** (`.border-glow-inner`, `.border-glow-card`, the `@media (hover: none)`
block): the stock inner element
uses `overflow: auto`, which both risks a stray scroll container around card
content and clips a focus ring drawn with a positive `outline-offset` on a
descendant; it is `visible` here. The stock six stacked black shadows do nothing
on a near-black page and are swapped for the site's one elevation step. And on
touch devices the glow layers are not painted at all — there is no pointer to
track, and a hover affordance on a card that is not clickable must not imply
interactivity.
