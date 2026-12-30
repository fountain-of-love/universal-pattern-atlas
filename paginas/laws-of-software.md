---
titel: Thirteen laws for software
icoon: tandwiel
type: phenomenon
world: technology-ai
spine: [technology-ai, computing]
level: 8
sources:
  - [Observed universal laws the 13 laws of IT systems, https://github.com/fountain-of-love/observed-universal-laws/blob/main/universal-laws/it-systems.md]
  - [The 13 laws of technology, https://github.com/fountain-of-love/advanced-technology-and-infrastructure/blob/main/13-laws-of-technology.md]
  - [Refactorings according to the 13 IT laws, https://github.com/fountain-of-love/advanced-technology-and-infrastructure/blob/main/refactorings-according-to-13-IT-laws]
  - [Martin Fowler on refactoring, https://refactoring.com/]
patterns:
  - pattern: feedback
    rung: shared-mechanism
    strength: primary
    status: proposed
    by: claude
  - pattern: resilience
    rung: shared-mechanism
    strength: strong
    status: proposed
    by: claude
  - pattern: reflexivity
    rung: functional-correspondence
    strength: strong
    status: proposed
    by: claude
  - pattern: networks
    rung: shared-mechanism
    strength: weak
    status: proposed
    by: claude
manifestations:
  - page: living-charter
    pattern: scaling
    rung: structural-analogy
    status: proposed
    by: claude
  - page: eightfold-governance
    pattern: reflexivity
    rung: structural-analogy
    status: proposed
    by: claude
---

<!-- Phenomenon page, level 8. Form: encounter, intuition, deeper, the underlying patterns, where else, thread.
     The graph data is in the front matter above; see docs/ARCHITECTURE.md, sections 6 to 8. -->

<!-- .hero -->
*Technology & AI · Computing*

# Thirteen laws for *software*

Good software teams learn the same lessons again and again: change in small steps, let failures stay small, make the system show what it is doing. What if those lessons are one pattern seen from the inside of a machine?

**[Where else does this appear?](#laws-of-software-elsewhere)** · [Technology & AI](technology-ai.md)

<!-- #laws-of-software-intuition .tekst kort="Intuition" -->
*What it means*

## The thirteen laws, in code

The author translates the thirteen laws into thirteen laws of IT systems, numbered W I to W XIII. They run from code quality and modularity to sustainable stewardship.

---

Each law is a short instruction a developer would recognise: isolate failures, match complexity to the problem, prefer the simplest adequate form, make behaviour inspectable. Little in them is new; the claim is in the ordering and in the link to the same thirteen laws in other worlds.

This atlas's own code is reviewed against these thirteen laws. As with every mapping here, it is a working hypothesis to examine, not an established theory.

<!-- #laws-of-software-deeper .uitklappers kort="Deeper" -->
*Go deeper*

## From practice to principle

### What the source says

The thirteen laws are: code quality and modularity; iteration and resiliency; fault tolerance and decoupling; architectural discernment; right-sizing and balance; observability and truthfulness; security and integrity; collaboration and interoperability; intentional design and value; simplicity; operational mindfulness; scalability and efficiency; and sustainable stewardship.

The draft descriptions are plain. Iteration builds resilience "through small changes, feedback, and continuous learning". Fault tolerance isolates failures so a system can continue through graceful degradation. Observability makes behaviour transparent, inspectable and verifiable.

Martin Fowler's catalogue of refactorings also inspired the work. The author has mapped Fowler's refactorings to the thirteen laws and suggested further refactorings for concerns such as resilience, security and stewardship.

### How it maps

The primary link is feedback. Small, verifiable steps are a feedback loop: change a little, check, learn, change again. Refactoring works the same way, one behaviour-preserving step at a time with tests run after each.

Resilience is a shared mechanism too. Fault tolerance, decoupling and graceful degradation are the engineering forms of redundancy and containment that keep ecosystems and organisations going when one part fails.

Reflexivity appears as observability: a system that shows itself, so that people can see what it is doing and correct it. Networks appear, more weakly, in interoperability and decoupling: how parts connect, and how loosely.

### Test and challenge

The feedback and resilience readings are strong, because they name mechanisms software engineering already uses and measures. Here the pattern is not a metaphor: a retry, a circuit breaker or a test suite is a working feedback or containment device.

The reflexivity reading is softer. An observable system shows its state, but it does not reflect on itself; the reflecting is done by the people who read the logs. It is a functional correspondence, not the same thing.

The ordering is the weakest part. Most of these practices are widely known; whether thirteen is the right number, and whether each law lines up with its counterpart in other worlds, is not settled. The source itself calls the numbering provisional.

### Open questions

Would a team that follows these thirteen laws build better software than a team that follows any good set of practices? Which of Fowler's refactorings fit no law at all, and what would that say about the mapping?

<!-- #laws-of-software-patterns .kaarten kort="Patterns" -->
*Discover the underlying patterns*

## Recurring structures found across other worlds

<!-- icoon=terugkoppeling meer="Explore this pattern" -->
### [Feedback & regulation](feedback.md)

Primary. Iteration in small, verifiable steps. A shared mechanism. Status: proposed.

<!-- icoon=schild meer="Explore this pattern" -->
### [Resilience & renewal](resilience.md)

Strong. Fault tolerance and graceful degradation. A shared mechanism. Status: proposed.

<!-- icoon=venster meer="Explore this pattern" -->
### [Reflexivity & self-awareness](reflexivity.md)

Strong. Observability: a system that shows itself. A functional correspondence. Status: proposed.

<!-- icoon=brug meer="Explore this pattern" -->
### [Networks & interdependence](networks.md)

Weak. Interoperability and decoupling between parts. A shared mechanism. Status: proposed.

<!-- #laws-of-software-elsewhere .kaarten vorm=tegels kort="Elsewhere" -->
*Where else does this appear?*

## The same shape in other worlds

Each connection names its rung on the scale: how deep the likeness goes.

<!-- icoon=handtekening meer="Structural analogy" -->
### [A charter that carries its values](living-charter.md)

Charter & Sovereignty. The same thirteen laws, applied to an organisation instead of software.

<!-- icoon=lantaarn meer="Structural analogy" -->
### [Five wisdoms and an eightfold path](eightfold-governance.md)

Purpose & Ethics. The source pairs each governance principle with one law of IT, provisionally.

<!-- .slot -->
## Follow the thread

<!-- icoon=lamp meer="Into flourishing" -->
### [Learning](learning.md)

Changing what you do based on what happened, one small step at a time.

<!-- icoon=terugkoppeling meer="To the law" -->
### [Improvement](law-improvement.md)

Continuous improvement, the law behind iteration and refactoring.

<!-- icoon=chip meer="Back to the world" -->
### [Technology & AI](technology-ai.md)

The world this page belongs to.
