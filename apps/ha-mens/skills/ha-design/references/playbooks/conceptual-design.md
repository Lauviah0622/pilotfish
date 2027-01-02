# Conceptual design — build an evolvable model

Trigger: new domain model, confused abstractions, desire to assess elegance or composition. Inputs: actual needs, domain cases, current model; research missing domain facts first.

1. Use [conceptual-modeling](../methods/conceptual-modeling.md) to derive relationships and invariants from phenomena. Present a minimal concept/transformation and example. Align on meaning before schema.
2. Use [design-space](../methods/design-space.md) to explore dimensions and compositions, counterexamples, boundaries, and implicit requirements. Compare alternative conceptual models using [comparison](../methods/comparison.md).
3. Revise the model in response to counterexamples, then remove unnecessary concepts using [scope-distillation](../methods/scope-distillation.md). Separate exploration from implementation scope. Discuss important semantic or taste trade-offs jointly.
4. Only when feasibility has consequential uncertainty, use [experiment](../methods/experiment.md) for a minimal vertical slice or concrete example. If refuted, return to steps 1–3 instead of adding exceptions.
5. Consolidate model, relationships, invariants, applicability boundaries, current necessary scope, and next steps. Route technical structure to [architecture](architecture.md), production implementation to `ha-deliver`.

Done: model explains representative cases, limitations and unknowns are visible, concepts have reasons, and speculative needs are not preimplemented. The user may continue exploring; do not force convergence. Deliver model diagram/type sketch, examples, and trade-offs. Skip full divergence for clear local changes. Source: interview Q1–5 and Q10.
