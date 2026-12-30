# 2. The atlas holds three layers, organised by the Fibonacci Blueprint

Date: 2026-12-30 · Status: accepted

## Context

The atlas began as thirteen patterns. It is now the Polymath Knowledge Architecture: a descriptive layer (what
recurs), a developmental layer (how systems flourish) and a normative layer (how to act). The site must stay simple
and reveal more as a reader follows their curiosity.

## Decision

- Three layer pages (`atlas`, `flourishing`, `laws`) and one page per member: 13 patterns, 9 principles, 13 laws
  (ids `law-<name>`, because principles and laws share names such as purpose and restoration).
- The Fibonacci Blueprint gets its own page and maps the layers onto its three manifestations: patterns are
  structure, flourishing is emergence, the laws are governance.
- Every item page has one form: an essence that is visible, collapsibles to go deeper, and a thread to one pattern,
  one principle and one law. Depth comes from clicking, not from long pages.
- The laws follow their source (Fountain of Love, Articles of Association, 7.2) for essence and conduct; the atlas
  adds depth without changing their meaning. The blueprint follows its own repository.
- One list of sixteen worlds (`paginas/worlds.md`): the twelve disciplines of the Polymath Academy and four wider
  ones. Pattern pages name their worlds with exactly these names.
- The ground rules keep the three kinds of claim apart: what is, what keeps systems viable, what we ought to do.

## Consequences

- 43 pages, all loaded by the sjabloon at once; no build step.
- The old pattern set (feedback loops, thresholds, cycles, spirals, self-similarity, branching, symmetry, boundaries,
  gradients and flows, variation and selection, nesting) is folded into the new thirteen and removed.
- Changes to the laws start in their source, not here.

## Sources

- [The Living Fibonacci Blueprint](https://github.com/fountain-of-love/fibonacci-blueprint)
- [Polymath Academy](https://polymathacademy.com/): its knowledge pages and modules give the twelve disciplines.
- [Fountain of Love, Articles of Association, 7.2](https://github.com/fountain-of-love/operating-model/blob/main/FOUNDATION_draft.md)
