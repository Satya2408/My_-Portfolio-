# Kasula Satyakann — Portfolio

Personal portfolio site. Vite + React, plain CSS, no UI framework.

**Live résumé:** [`public/Kasula-Satyakann-Resume.pdf`](public/Kasula-Satyakann-Resume.pdf)

## Running it

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

The build output lands in `dist/`. `base` is set to `./` in [`vite.config.js`](vite.config.js), so the
same build works served from a domain root or from a subpath — a GitHub Pages
project site, a preview folder, anywhere.

## How it is put together

```
src/
  data/resume.js     every piece of content on the site, in one file
  components/        one component per section, each with its own stylesheet
  components/reactbits/   vendored React Bits components (see VENDOR-NOTES.md)
  hooks/             media queries, scroll spy, page visibility
  styles/            tokens, base layer, vendor overrides
```

`src/data/resume.js` is the single source of truth. Nothing in the components
hardcodes a fact about me; changing a job, a skill or a project means editing that
one file.

Stylesheets are plain CSS with custom-property design tokens. The cascade order is
load-bearing and is enforced by the import order in
[`src/main.jsx`](src/main.jsx) — tokens, then the base layer, then components, then
the vendor overrides last.

## Motion

Everything that animates can be stopped:

- The OS `prefers-reduced-motion` setting is honoured in both CSS and JS. When it
  is set, the WebGL backdrop and the pointer trail never mount at all, the scroll
  reveal renders its text at full opacity, and the typed role line renders as
  static text.
- Otherwise a fixed **Pause motion** button in the bottom-left corner stops the
  backdrop, the pointer trail and the typed role line together. The choice is
  remembered.
- The backdrop's render loop also stops while the tab is in the background.

## Third-party components

The components under `src/components/reactbits/` come from
[React Bits](https://reactbits.dev). They are vendored rather than installed,
because several needed correctness or accessibility fixes to work here — global
`ScrollTrigger` teardown, invalid heading markup, a leaked GSAP tween, a pointer
effect that could only track its own parent box. Every change is marked with a
`PATCH:` comment at the line it affects and summarised in
[`VENDOR-NOTES.md`](VENDOR-NOTES.md).

[`AGENT.md`](AGENT.md) is the UI quality rulebook the build was held to.
