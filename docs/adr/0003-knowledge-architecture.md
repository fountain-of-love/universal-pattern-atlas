# 3. A knowledge graph in front matter, thirteen worlds on the spiral

Date: 2026-12-30 · Status: accepted

## Context

The atlas grows from three layers into the Polymath Knowledge Architecture: people enter through any subject, go
deeper, and move sideways through patterns. A proposal described a knowledge spine, pattern portals, six layers of
understanding, a Pattern Discovery Interface on every leaf page, and a typed knowledge graph. The site must stay
simple (at most four menu buttons), drawn by the sjabloon, and readable as plain text.

## Decision

- **The graph lives in front matter.** Each page carries `type`, `world`, `spine`, `level` and typed `patterns` and
  `manifestations`. The sjabloon ignores keys it does not use; tested with its YAML reader. No database, no build step.
- **One scale for every connection:** five rungs (resemblance to shared mechanism) and four statuses (proposed,
  supported, tested, contested). It replaces the evidence ladder. What an AI proposes stays `proposed` with `by` set,
  until a person reviews it.
- **`scripts/graph.mjs`** checks the vocabulary, the targets and that every typed relationship is also visible on
  the page, and writes `graph.json`. It reads YAML with the sjabloon's own reader rather than a copy. Node 20 LTS.
- **Thirteen worlds** keyed to the thirteen steps of the spiral (s.00 to s.05-5), as given by the author, grouped in
  five coils (0, 1, 2, 3, 5) that the Worlds page shows closed until opened. Step ids are identifiers, not labels.
  This needed one addition to the sjabloon: tiles with `open=0` start closed and unfold from their heading. The
  disciplines of the Polymath Academy become fields inside them.
- **The spine is the spiral:** the eight levels of knowledge are the eight stages, and going one level deeper is a
  passage, with light and shadow from `data/spiral-polarity-map.yml`.
- **Six layers of understanding** map onto the existing page rhythm: hero, essence, collapsibles, discovery, thread.
- **Thirteen principles:** four (diversity, differentiation, rhythm, transformation) proposed by an AI and marked so.
- **Patterns keep their thirteen**, with richer names (such as Feedback & regulation); cycles is a subpattern of
  oscillation and resonance, whose page is the first pattern portal.
- **First slice before scale:** Economy & Exchange → business cycles → the cycles portal → tides, circadian rhythms,
  predator–prey cycles.
- Not built yet, by choice: search, graph view, learning pathways, field and topic pages, ingestion.

## Consequences

- A typed relationship is written twice: as data in the front matter and as a card on the page. The graph check
  fails when they drift apart.
- The rung vocabulary is defined in `scripts/graph.mjs` and described in the specification.
- `graph.json` is generated and committed, so an AI can read it at the site's address.
- The spiral map was corrected in two places (a missing space after `-13-null:`); its `total-entities: 50` does not
  match the 39 entries and is left for its author.

## Sources

- The Polymath Knowledge Architecture proposal (2026-12-30), refined in [docs/ARCHITECTURE.md](../ARCHITECTURE.md).
- The spiral polarity map v1.2 ([data/spiral-polarity-map.yml](../../data/spiral-polarity-map.yml)).
- [The Living Fibonacci Blueprint](https://github.com/fountain-of-love/fibonacci-blueprint).
