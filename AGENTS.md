# AGENTS.md

Static, dependency-free brand manual website for **Raíz Café** (single-page HTML/CSS/JS; Spanish content). No build step, no package manager, no tests.

## Commands
- Open/serve: just open `index.html` in a browser, or run any static server from the repo root (e.g. `python -m http.server`). No install needed.
- No lint/typecheck/test tooling exists.

## Structure
- `index.html` — the whole site; content lives in Bootstrap sections (`#logotipo`, `#colores`, `#tipografia`, `#aplicaciones`).
- `css/style.css` — brand fonts and colors only (see below).
- `js/script.js` — smooth-scroll navbar handler (offsets by 70px for the fixed navbar).
- Assets (Bootstrap 5.3, Google Fonts) are loaded from CDNs, not vendored.

## Conventions
- Brand color utilities live in `css/style.css`: `espresso` = `#2C1E16`, `ocre` = `#D48C45`, `verde` = `#3B5249`. Keep HEX values in sync between CSS and the palette text shown in `index.html` if you change them.
- Typography: `Instrument Serif` (headings/logo, `.font-instrument`), `Space Mono` (detail/subtitles, `.font-space`), `Work Sans` (body, `.font-work`).
- When adding nav-anchored sections, give them an `id` (scroll target) and a `<section>` with `scroll-margin-top` handled in CSS; update the navbar links if needed.
- Site is in Spanish — keep new UI text in Spanish.
