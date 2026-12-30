# Polymath Knowledge Architecture: specification v1

A curiosity-driven, pattern-connected knowledge ecosystem. People enter through any subject, reveal deeper layers
as they go, and move sideways across worlds through the patterns those subjects share.

This specification turns the proposal of 2026-12-30 into what this repository builds. It keeps the proposal's ideas and
right-sizes them to three constraints: the site stays simple and elegant (at most four menu buttons), it is drawn by
the sjabloon from Markdown, and every page stays readable as plain text by a person or an AI.

## 1. Two directions, one graph

| Direction | Question | In the site |
|---|---|---|
| **Vertical: depth** | Where does this belong, and how deep does it go? | World → field → topic → concept → phenomenon → investigation |
| **Horizontal: connection** | Where else does this appear? | Every page links to the patterns it shows; every pattern portal links to its manifestations in other worlds |

Both are views of one knowledge graph. The graph lives in the front matter of each page (section 6); the page is the
presentation. One page has one place in the hierarchy and any number of typed relationships.

## 2. Three layers of claim

| Layer | Question | Kind of claim | Members |
|---|---|---|---|
| I · Descriptive: the Universal Pattern Atlas | What is recurring across reality? | What is; testable against the world | 13 patterns |
| II · Developmental: the Principles of Flourishing | How do systems develop and stay viable? | What tends to keep systems viable; testable over time | 13 principles |
| III · Normative: the Thirteen Universal Laws | How should we behave and decide? | What we ought to do; rests on judgement and shared values | 13 laws |

The laws are an ethical compass, not laws of nature. No pattern settles by itself what we ought to do.

## 3. The spine as a spiral: levels and passages

The vertical hierarchy has eight levels. They are the eight stages of the Fibonacci Blueprint, so going deeper is
moving inward along the spiral. Moving from one level to the next is a **passage**. (The word **coil** is kept for
the five groups of worlds, section 4.) Light and shadow come from [data/spiral-polarity-map.yml](../data/spiral-polarity-map.yml): the light pole is what the level
achieves when it works, the shadow pole how it fails.

| Level (stage) | Name | Contains | Light · shadow |
|---|---|---|---|
| 0 | Orientation | Welcome, the blueprint, the ground rules, explore | Potentialization · Negation |
| 1a | Foundations | The three layers: patterns, principles, laws | Origination · Dissolution |
| 1b | Worlds | The thirteen worlds (section 4) | Replication · Suppression |
| 2 | Fields | Subdivisions of a world | Equilibration · Destabilization |
| 3 | Topics | Coherent areas of study | Integration · Fragmentation |
| 5 | Concepts | Specific ideas and mechanisms | Orchestration · Chaos |
| 8 | Phenomena | Observable instances, cases | Amplification · Diminution |
| 13 | Investigations | Comparisons, models, open research | Unification · Dissociation |

| Passage | From → to | Light · shadow | What the reader does |
|---|---|---|---|
| 1-1 | Foundations → worlds | Ignition · Extinction | Picks a world to enter |
| 1-2 | Worlds → fields | Stabilization · Destabilization | Finds their footing in one field |
| 2-3 | Fields → topics | Conjugation · Separation | Connects to a coherent topic |
| 3-5 | Topics → concepts | Crystallization · Dissolution | Grasps a precise idea |
| 5-8 | Concepts → phenomena | Integration · Fragmentation | Sees the idea at work in a case |
| 8-13 | Phenomena → investigations | Consolidation · Collapse | Compares, tests, models |
| 13-null | Investigation → new question | Completion · Incompletion | Opens a new cycle, often in another world |

The four paths (Initiation, Stabilization, Crystallization, Integration arcs) are reserved for learning pathways
(section 9). A page is not required to sit on every level: a world may go from field straight to concept.

## 4. Thirteen worlds

The worlds follow the thirteen steps of the spiral: 1 + 2 + 2 + 3 + 5 = 13. They are grouped in five **coils**, one per
stage of the spiral: coil 0 Intent (1 world), coil 1 Direction and field (2), coil 2 Tensions (2), coil 3 Dances (3),
coil 5 The working system (5). The Worlds page shows the five coils closed; opening a coil reveals its worlds. The step
ids (s.00 to s.05-5) stay in the front matter as identifiers and are not shown to readers. Each world deepens into
fields. A polymath
crosses worlds rather than living in one; the disciplines of the Polymath Academy appear as fields across several
worlds, and the Worlds page says so in those terms.

| Step | World | Page | Focus | Spiral step: light · shadow |
|---|---|---|---|---|
| s.00 | Charter & Sovereignty | `charter-sovereignty` | Founding legitimacy, consent, rights, mission | Void / Chaos · Form |
| s.01a | Purpose & Ethics | `purpose-ethics` | Shared ethos, codes, duties, moral compass | Invitation · Rejection |
| s.01b | Knowledge & Science | `knowledge-science` | Literacy, inquiry, truth-seeking, transmission of knowing | Reaction · Withdrawal |
| s.02-1 | Care & Wellbeing | `care-wellbeing` | Health, safety, adaptive resilience | Motion · Stillness |
| s.02-2 | Infrastructure & Habitat | `infrastructure-habitat` | Housing, mobility, public works | Comprehension · Ignorance |
| s.03-1 | Land & Ecology | `land-ecology` | Stewardship of place, biodiversity, natural cycles | Fusion · Separation |
| s.03-2 | Manufacture & Craft | `manufacture-craft` | Transforming matter: standards, production, architecture | Composition · Disorder |
| s.03-3 | Energy Systems | `energy-systems` | Generation, grids, flows, storage | Fluxion · Stagnation |
| s.05-1 | Information & Media | `information-media` | Records, archives, libraries, channels of signal | Intention · Aimlessness |
| s.05-2 | Technology & AI | `technology-ai` | Tools, platforms, digital integrity, applied capabilities | Perception · Oblivion |
| s.05-3 | Governance & Commons | `governance-commons` | Law, civic coordination, balance, shared resources | Action · Paralysis |
| s.05-4 | Culture & Education | `culture-education` | Story, arts, skills, learning, transmission of meaning | Expression · Repression |
| s.05-5 | Economy & Exchange | `economy-exchange` | Value flows, markets, reciprocity, circulation | Translation · Obfuscation |

## 5. Six layers of understanding on every page

Depth inside one page follows six layers. A newcomer sees the first two; the rest is one click away.

| Layer | Question | Where on the page |
|---|---|---|
| 1. Encounter | What am I looking at? | The hero: an image in words, a phenomenon, a question |
| 2. Intuition | What does it mean? | The essence block, always open |
| 3. Understanding | How does it work? | Collapsible: components, phases, mechanisms |
| 4. Formalisation | How can we describe it precisely? | Collapsible: models, terms, mathematics in words |
| 5. Investigation | What can we test or challenge? | Collapsible: evidence, competing explanations, limits |
| 6. Synthesis | What new understanding can we create? | Where else does this appear, and the thread |

Depth is not difficulty. A page's level says how deep in the hierarchy it sits; its layers say how far a reader goes.
A hard topic still opens with an accessible encounter.

The pattern, principle and law pages already follow this rhythm in their own form: hero, essence, collapsibles,
thread.

## 6. The knowledge graph in front matter

Every page carries its graph data in its front matter. The sjabloon reads `titel`, `menu` and `icoon` and ignores the
rest; `scripts/graph.mjs` reads all of it.

```yaml
titel: Business cycles
type: concept                     # orientation, layer, world, field, topic, concept, phenomenon, investigation,
                                  # pattern, principle, law
world: economy-exchange           # one primary world
spine: [economy-exchange, macroeconomics, economic-cycles]   # its place: world, field, topic (pages may not exist yet)
level: 5                          # the level of section 3 (depth); worlds also carry coil: 0, 1, 2, 3 or 5
patterns:                         # what it exhibits
  - pattern: resonance
    rung: structural-analogy      # section 7
    strength: primary             # primary, strong, weak
    status: proposed              # section 7
    by: claude                    # who proposed it: a person or an agent
manifestations:                   # the same pattern elsewhere, for "Where else does this appear?"
  - page: predator-prey-cycles
    pattern: resonance
    rung: mathematical-correspondence
    status: proposed
    by: claude
```

`scripts/graph.mjs` checks every page against this vocabulary, checks that every relationship points to a page that
exists, checks that every pattern and manifestation in the front matter is also linked in the visible page, and
writes `graph.json`: the whole graph as one file for an AI or a visualisation.

## 7. One scale for every connection

The proposal's relationship scale and the atlas's evidence ladder are one scale. Every cross-domain connection names
its **rung** and its **status**.

| Rung | Meaning |
|---|---|
| `resemblance` | Similar appearance or behaviour; a metaphor at most |
| `structural-analogy` | Comparable arrangement of parts |
| `functional-correspondence` | Similar role within its system |
| `mathematical-correspondence` | The same formal structure, such as the same equations |
| `shared-mechanism` | The same or a closely related cause |

| Status | Meaning |
|---|---|
| `proposed` | Suggested by a person or an AI; not yet reviewed. Everything an AI writes starts here. |
| `supported` | Reviewed by a person, with a reason or a source |
| `tested` | A prediction from the connection was checked against data and held |
| `contested` | Serious disagreement; the page says why |

A connection is a proposal until a person approves it: AI proposes, people decide.

## 8. Page forms

| Type | Level | Form |
|---|---|---|
| world | 1b | Hero with its coil · essence · fields as tiles (linked when the page exists) · Deeper: on the spiral, patterns that run through it, principles and laws at stake, where it goes wrong · thread |
| topic, concept, phenomenon | 3, 5, 8 | Hero with the spine as eyebrow · intuition · Deeper: understand, describe precisely, test and challenge, open questions · **the underlying patterns** · **where else does this appear?** · thread |
| pattern (portal) | 1a | Hero · essence · Deeper · **manifestations** across worlds · thread |
| principle, law | 1a | Hero · essence · Deeper · thread |

The two bold blocks on topic, concept and phenomenon pages are the **Pattern Discovery Interface**: built in from the
first page, not added later. The manifestations block on a pattern page is its mirror.

## 9. Navigation

- **The menu holds four doors:** Patterns, Flourishing, Laws, Blueprint. Welcome sits behind the logo.
- **Explore by world:** Welcome → Worlds → a world → its fields.
- **Explore by pattern:** Patterns → a pattern → its manifestations.
- **Explore by question:** Explore with an AI, using llms.txt and `graph.json`.
- **Learning pathways** (later): curated walks, one per arc of the spiral.
- **Graph view** (later): drawn from `graph.json`, next to ordinary navigation, never instead of it.

## 10. A living taxonomy

When something does not fit, decide which it is:

1. A new manifestation of an existing pattern.
2. A subpattern (such as cycles within resonance).
3. An intersection of two patterns.
4. A distinct new pattern: it appears in at least three unrelated worlds, with at least one connection above the
   resemblance rung.
5. A higher-order pattern that explains several others.

Every count (13 patterns, 13 principles, 13 laws, 13 worlds) is an organising grammar, not a law of nature.

## 11. Roadmap

| Phase | What | State |
|---|---|---|
| 1 | Spine, worlds, page types, metadata model | this specification |
| 2 | Pattern portals with richer names | first portal: resonance (cycles) |
| 3 | Page templates and the Pattern Discovery Interface | in the first slice |
| 4 | Representative branches | first slice: Economy & Exchange → business cycles, with tides, circadian rhythms and predator–prey cycles |
| 5 | Navigation: pathways, graph view, search | later |
| 6 | Feed the ecosystem: import conversations and documents, extract concepts, propose relationships for review | route ready (section 12); waiting for material in `input/` |
| 7 | Contributor workflows, proposals, experiments | later |

The first slice tests the whole idea before content scales: can a reader go from business cycles to the cycles
portal, and from there to tides, circadian rhythms and predator–prey cycles, and back?

## 12. Feeding the atlas

Source material enters through `input/`, a local folder that git ignores, so nothing in it is published by accident.

| Folder | Material | Becomes |
|---|---|---|
| `input/examples/` | Illustrative examples: cases, stories, observations, conversations | Phenomenon and case pages (level 8) inside a world, with the Pattern Discovery Interface |
| `input/blueprint-origins/` | How the Fibonacci Blueprint emerged, including the analysis of ancient civilisations | The story of the blueprint's emergence, linked from the blueprint page; and examples in the worlds they belong to |

Material from `input/blueprint-origins/` plays two roles at once: it is evidence of how the blueprint came to be, and
each civilisation is an example in its own right. A page about one ancient civilisation belongs to a world, shows
patterns, and is also linked from the story of the blueprint's emergence.

The route from material to page:

1. **Attune:** an AI reads the material and proposes pages: type, world, spine, level, and the patterns each shows.
2. **Compose:** every connection is written with its rung and `status: proposed`, `by: <agent>`. A page names its
   source in plain words in a `sources` list in its front matter, never as a path into `input/`.
3. **Express:** a person reads the page, approves or corrects it, and only then is it published. Approval turns a
   connection from `proposed` into `supported`.

Interpretations of ancient civilisations are held to the same scale as everything else: a correspondence between a
civilisation's structure and the blueprint is a structural analogy at most unless a shared mechanism is shown, and
historical claims name their source.

## 13. The inverse: reading an example through the blueprint

The examples helped reveal the blueprint. The inverse holds the blueprint against an example to see what it leaves
out: blanks to name, values to refine, values to impute. This is what the atlas's author calls imputing: filling a
blank with a well-reasoned proposal, clearly marked as such.

Each example can carry a **blueprint reading** in its front matter: one entry per stage, each a block map with a
`state`, a `value` and, when an agent proposed it, `by`.

```yaml
blueprint:
  intent:
    state: source              # stated in the source material
    value: To bring consciousness, community and technology into balance (article 3).
  functions:
    state: blank               # nothing in the source yet; the value may hold the open question
    value: Which organ infers, designs, coordinates, orchestrates and executes?
  tensions:
    state: imputed             # proposed to fill a blank; stays a proposal until a person confirms it
    by: claude
    value: Rootedness against agility (article 2) holds stability against change.
```

| Stage key | Stage | State | Meaning |
|---|---|---|---|
| `intent` | 0 · Intent | `source` | Stated in the material |
| `direction` | 1a · Direction | `confirmed` | Imputed earlier, now confirmed by a person |
| `field` | 1b · Field | `imputed` | Proposed by an agent or a person to fill a blank; needs `by` |
| `tensions` | 2 · Tensions | `blank` | Nothing yet; the value may hold the open question |
| `dances` | 3 · Dances | `inconsistent` | The material contradicts itself or the blueprint; the value says how |
| `functions` | 5 · Functions | | |
| `governance` | 8 · Governance | | |
| `flourishing` | 13 · Flourishing | | |

On the page, the reading is a block of eight tiles that starts closed (`#<id>-blueprint`, `.kaarten open=0`): the
reader opens it when curious. Each tile ends with its state in words. `scripts/graph.mjs` checks the stage keys and
states, refuses imputed values without `by`, and counts the blanks and imputed values across the atlas, so the gaps
in the knowledge are visible in one line.
