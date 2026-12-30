# 1. The site is drawn by the sjabloon, loaded from outside the repository

Date: 2026-12-30 · Status: accepted

## Context

The atlas has two readers: people on a website, and AI models that are given a link to the repository. Both must
read the same content. The nieuwe-partij and Concordia sites already solve this with the sjabloon: a site is only
`index.html`, `site.yml` and `paginas/*.md`, and the sjabloon turns that Markdown into a site in the browser.
The Markdown stays readable on GitHub and to a model, because everything the site needs is hidden in comments.

The sjabloon must not be copied into this repository: one behaviour, one place.

## Decision

- The atlas follows the sjabloon's contract: `index.html`, `site.yml`, `paginas/*.md`, `llms.txt`, `.nojekyll`.
- `index.html` loads the sjabloon from `http://localhost:8772/` when the page runs on localhost, and otherwise from
  `/sjabloon/`: the organisation's own copy on `fountain-of-love.github.io`, the same origin as this project site
  (`fountain-of-love.github.io/universal-pattern-atlas/`). Each organisation hosts its own copy, synced from one
  central sjabloon folder; the atlas never changes when the sjabloon improves. (Amended 2026-12-30: this replaces the
  earlier CDN address.)
- The address is chosen by host name only, never by a query parameter, so no visitor can make the site load a
  script from elsewhere.
- Content is written in English; the keys of `site.yml` stay the sjabloon's (Dutch).

## Consequences

- No build step and no dependencies in this repository; GitHub Pages serves it as it is.
- Until the hub `fountain-of-love.github.io` serves `/sjabloon/`, the published atlas cannot draw itself; it then
  shows its fallback message with a link to `llms.txt`.
- A few labels drawn by the sjabloon itself (the footer's "Pagina's" and "Contact", "Lees verder") are Dutch until the
  sjabloon supports a language setting.
- The check (`scripts/controle.mjs`) lives in the sjabloon and is run against this folder.

## Sources

- The sjabloon's `README.md` and `docs/MARKDOWN.md`.
- concordia-licht: the first site built this way.
- [llms.txt](https://llmstxt.org/): the convention for a model's entry point.
