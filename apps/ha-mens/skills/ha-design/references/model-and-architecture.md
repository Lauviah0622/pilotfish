# Concepts and architecture: on-demand judgment guide

Ask how the phenomenon works before choosing classes, tables, patterns, or layers. Propose a minimal domain-language model that guides decisions: entities, relationships, behaviors, invariants as relevant. Explain meaning with concrete inputs, outputs, state transitions, time, and lifecycle.

## Expansion and pruning

Select representative cases along relevant dimensions: zero/one/many, time and order, composition and exclusion, actors or sources, retries, cancellation, uncertainty, failure, lifecycle. Do not blindly enumerate a Cartesian product; prioritize real possibilities, risk, and power to falsify assumptions.

- Reduction: What meaningful distinction disappears if the concept is removed?
- Composition / Closure: Can existing operations compose into new behaviors? Can their outputs be used by the next operation? Do not assume commutativity or idempotence.
- Orthogonality: Are independently varying things needlessly coupled?
- Expressiveness / Boundary: Does the model naturally express real cases? What explicitly falls outside it? If it can express everything but constrain no decisions, it may be too vague.
- Realizability: Trace one actual path through data, state, ownership, interfaces, dependencies, migration, and failure handling. Use a walking skeleton if needed. Do not hide conceptual defects behind infrastructure complexity.

Separate current design needs, concepts whose semantics matter now but need not be fully implemented, known deferred needs, and speculation. Explain the concrete cost of deferring any supposedly essential foundation; without evidence, favor simple reversible implementation. Prefer existing technology and understandable direct links over isolation for aesthetically pleasing layers.

## Architecture artifacts

Externalize design using appropriate type signatures, data models, module responsibilities, state owners, dependency directions, and event/data flows. Give important paths an explainable owner; avoid exposing unnecessary internals to callers. Record why distinctions matter, alternatives and trade-offs, and what may evolve.

## Interview examples (illustrative, not universal specifications)

- Promotions: start with a transformation of a product collection, then challenge time, membership, stacking, and ordering. Consider making context or pricing results explicit, without implementing a rule engine for all imagined cases.
- Sleep journal: start with lightweight paper-like recording. Distinguish event time from semantic date, raw evidence from confirmed records, stable identity from revisable content. Observation/Entry/Revision/Context is one realization, not four immutable tables. Preserve higher-level intent and establish equivalence or improvement before changing the design.
