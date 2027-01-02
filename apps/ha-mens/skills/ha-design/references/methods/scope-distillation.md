# Scope distillation

Use after exploration produces a heavy model, when speculative requirements impose present cost, or before handoff. Inputs: candidate concepts, requirements, hypothetical cases, cost/risk.

1. Restate the objective and success conditions. For each concept ask: "If removed, which observable current case fails?" Without an answer, do not directly add it to production implementation.
2. Classify candidates: implement now; establish semantics now; defer known functionality; speculative; out of scope. Establishing semantics does not mean building an extension point. Preserve only names, relationships, or rationale unless omission would cause demonstrably high migration cost.
3. Compare each early commitment: current cost, boundaries likely to change if deferred, migration/rollback cost, evidence, and when to revisit. Prefer reversible choices; uncertainty is not a confirmed future requirement.
4. After removing, merging, or making concepts more concrete, rerun original representative cases. Only real invariants should prevent removal. Preserve desired human learning and exploration; do not treat it as waste that must be compressed.
5. For delivery, record scope, non-goals, retained invariants, and triggers to revisit deferred items. Do not require a ticket for every deferred item.

Example: if a journal has no widget input, understand the semantic difference between raw observations and confirmed records without necessarily building an Observation subsystem. If widget capture is already required, implement the necessary persistence and flow. Illustrative, not a change request for the existing app.

Done: each retained abstraction has a traceable reason; no production implementation exists solely for hypothetical requirements; scope is clear and verifiable. Sources: interview Q2–5; Fairbanks's risk-driven selection of architecture activities. Not a mechanical cost formula.
