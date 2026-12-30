# Universal Pattern Atlas

What recurs, what flourishes, how to act. The **Polymath Knowledge Architecture**: a curiosity-driven,
pattern-connected knowledge ecosystem, written to be explored with an AI. The specification is
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

**Give an AI the link to this repository, or to [llms.txt](llms.txt), and start exploring.**
Prompts to begin with are in [Explore with an AI](paginas/explore.md).

| Layer | Question | Members |
|---|---|---|
| I · Descriptive: [the Universal Pattern Atlas](paginas/atlas.md) | What is recurring across reality? | 13 patterns |
| II · Developmental: [the Principles of Flourishing](paginas/flourishing.md) | How do systems develop and maintain viability? | 13 principles (4 proposed) |
| III · Normative: [the Thirteen Universal Laws](paginas/laws.md) | How should we behave and make decisions? | 13 laws |

Across the layers run [thirteen worlds](paginas/worlds.md), keyed to the thirteen steps of the spiral, each deepening
level by level from world to field, topic, concept and phenomenon, grouped in five coils.

[The Fibonacci Blueprint](paginas/blueprint.md) organises, connects, governs and evolves all three
([source](https://github.com/fountain-of-love/fibonacci-blueprint)). The laws come from the Fountain of Love's
Articles of Association, [section 7.2](https://github.com/fountain-of-love/operating-model/blob/main/FOUNDATION_draft.md).

## Read the atlas as text

Start: [Welcome](paginas/welcome.md) · [Worlds](paginas/worlds.md) · [Explore with an AI](paginas/explore.md) · [Ground rules](paginas/ground-rules.md) · [The Fibonacci Blueprint](paginas/blueprint.md) · [The Living Fibonacci Blueprint (full text)](paginas/living-blueprint.md) · [How the blueprint emerged](paginas/blueprint-origins.md)

**The blueprint, recurring** (one matrix per stage): [2 · Two tensions](paginas/recurring-tensions.md) ·
[3 · Three mediators](paginas/recurring-dances.md) · [5 · Five functions](paginas/recurring-functions.md) ·
[8 · Eight principles](paginas/recurring-governance.md) · [13 · The cycle of flourishing](paginas/recurring-cycle.md)

**The worlds** ([overview](paginas/worlds.md)):
[Charter & Sovereignty](paginas/charter-sovereignty.md) · [Purpose & Ethics](paginas/purpose-ethics.md) ·
[Knowledge & Science](paginas/knowledge-science.md) · [Care & Wellbeing](paginas/care-wellbeing.md) ·
[Infrastructure & Habitat](paginas/infrastructure-habitat.md) · [Land & Ecology](paginas/land-ecology.md) ·
[Manufacture & Craft](paginas/manufacture-craft.md) · [Energy Systems](paginas/energy-systems.md) ·
[Information & Media](paginas/information-media.md) · [Technology & AI](paginas/technology-ai.md) ·
[Governance & Commons](paginas/governance-commons.md) · [Culture & Education](paginas/culture-education.md) ·
[Economy & Exchange](paginas/economy-exchange.md)

**The first branch, all the way down:** [Business cycles](paginas/business-cycles.md) ·
[Predator–prey cycles](paginas/predator-prey-cycles.md) · [Circadian rhythms](paginas/circadian-rhythms.md) ·
[Tides](paginas/tides.md)

**Examples from the observed universal laws:** [A charter that carries its values](paginas/living-charter.md) ·
[Five wisdoms and an eightfold path](paginas/eightfold-governance.md) · [Systematics](paginas/systematics.md) ·
[Twelve keys](paginas/twelve-keys.md) · [Thirteen laws for software](paginas/laws-of-software.md) ·
[The archetypical journey](paginas/archetypical-journey.md)

**I · The patterns** ([overview](paginas/atlas.md)):
[Geometry](paginas/geometry.md) · [Scaling](paginas/scaling.md) · [Networks](paginas/networks.md) ·
[Resonance](paginas/resonance.md) · [Flows](paginas/flows.md) · [Feedback](paginas/feedback.md) ·
[Emergence](paginas/emergence.md) · [Evolution](paginas/evolution.md) · [Information](paginas/information.md) ·
[Uncertainty](paginas/uncertainty.md) · [Reflexivity](paginas/reflexivity.md) · [Resilience](paginas/resilience.md) ·
[Agency](paginas/agency.md)

**II · Flourishing** ([overview](paginas/flourishing.md)):
[Learning](paginas/learning.md) · [Adaptation](paginas/adaptation.md) · [Diversity](paginas/diversity.md) ·
[Differentiation](paginas/differentiation.md) · [Reciprocity](paginas/reciprocity.md) · [Co-evolution](paginas/co-evolution.md) ·
[Rhythm](paginas/rhythm.md) · [Regeneration](paginas/regeneration.md) · [Restoration](paginas/restoration.md) ·
[Transformation](paginas/transformation.md) · [Balance](paginas/balance.md) · [Coherence](paginas/coherence.md) ·
[Purpose](paginas/purpose.md)

**III · The laws** ([overview](paginas/laws.md)):
[Self-reflection](paginas/law-self-reflection.md) · [Improvement](paginas/law-improvement.md) ·
[Imperfection](paginas/law-imperfection.md) · [Wisdom](paginas/law-wisdom.md) · [Moderation](paginas/law-moderation.md) ·
[Truth](paginas/law-truth.md) · [Integrity](paginas/law-integrity.md) · [Compassion](paginas/law-compassion.md) ·
[Purpose](paginas/law-purpose.md) · [Beauty](paginas/law-beauty.md) · [Restoration](paginas/law-restoration.md) ·
[Care](paginas/law-care.md) · [Harmony](paginas/law-harmony.md)

## How the site deepens

The site shows little at first and more as you follow your curiosity. Welcome shows three doors. A layer page shows
its members as tiles. An item page shows an essence; "Go deeper" opens where it appears, how to recognise it,
questions to bring and where it misleads; "Follow the thread" leads to one pattern, one principle and one law.

## How this site is made

This repository holds only what the atlas owns:

| File | What |
|---|---|
| `index.html` | the shell: header, content, footer, and a loader for the sjabloon |
| `site.yml` | who the site is: name, colours, the order of the pages |
| `paginas/*.md` | the content, one file per page |
| `llms.txt` | the same content as one entry point for language models |
| `graph.json` | the knowledge graph: every page and every typed relationship, generated |
| `data/` | the spiral polarity map: light and shadow per stage, step and passage |
| `scripts/graph.mjs` | checks the graph data in the front matter and writes `graph.json` |
| `.nojekyll` | so GitHub Pages serves the `.md` files as they are |

The layout, the building blocks and the behaviour come from the **sjabloon**, which is not in this repository.
`index.html` loads it from a local copy while you develop (`localhost`) and from the CDN once published. Why: see
[docs/adr/0001-site-via-sjabloon.md](docs/adr/0001-site-via-sjabloon.md). How to write a page: the sjabloon's
`docs/MARKDOWN.md`.

## Run it locally

You need Python 3 and a copy of the sjabloon next to this repository (or anywhere; adjust the path).
Serve the sjabloon on port 8772, the port `index.html` expects on localhost:

```bash
python3 -m http.server 8772 -d ../sjabloon
```

Then serve the atlas, in a second terminal:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Check before you publish

From the sjabloon's folder: every page loads, every block is known, every anchor is unique, every internal link
works, and every page is listed in this README and in `llms.txt`.

```bash
node scripts/controle.mjs ../universal-pattern-atlas
```

Then, from this repository, check the knowledge graph and regenerate `graph.json` (Node 20 or newer; pass the
sjabloon's path if it is not next to this repository):

```bash
node scripts/graph.mjs ../sjabloon
```

## Add a page

The page forms, the front matter and the scale of connection are in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md),
sections 6 to 8. In short:

1. Copy a page of the same type: `economy-exchange.md` for a world, `business-cycles.md` for a topic, concept or
   phenomenon, `feedback.md` for a pattern, `learning.md` for a principle. Laws use the id `law-<name>`.
2. Fill the front matter: `type`, `world`, `spine`, `coil`, and every pattern or manifestation with its `rung`,
   `status` and `by`. What an AI proposes stays `status: proposed` until a person reviews it.
3. Prefix every anchor with the page id: anchors are unique across the whole site.
4. Add the id to `paginas` in `site.yml`, link it from its world, field or layer page, and add a line to `llms.txt`
   and this README.
5. Run both checks above.

A new pattern earns its place when it appears in at least three unrelated worlds, with at least one connection above
the resemblance rung. Corrections are as welcome as additions: say on which rung your claim stands.

## Publish on GitHub Pages

This repository is a project site of the Fountain of Love organisation: switch on **Settings → Pages → Deploy from a
branch → `main` / root**, and it is served at `https://fountain-of-love.github.io/universal-pattern-atlas/`. There is
no build step: every push republishes the content.

The sjabloon is not in this repository. Once published, `index.html` loads it from `/sjabloon/` on the organisation's
own site, `fountain-of-love.github.io`, which hosts a copy synced from the central sjabloon and lists this atlas as a
room in its `site-registry.yml`. When the sjabloon improves, only that copy changes; this repository does not.
