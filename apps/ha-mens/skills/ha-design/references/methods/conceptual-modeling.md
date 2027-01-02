# Conceptual modeling

Use for domain abstractions, data models, business rules, or models losing explanatory power. Inputs: real phenomena, terminology, user intent, existing model if any. Not schema-first; full DDD is not required.

1. Collect at least one normal case and one contrasting case. Describe in domain language who does what to what, what changes, and what must remain true. Distinguish identity, value, event, time, knowledge, and policy where warranted; keep distinctions only when they matter.
2. Express the smallest relationship or transformation (e.g. `Cart × Rules × Context → PricingResult`). Describe inputs, outputs, pre/postconditions, and what it cannot express. Offer another shape if based on materially different assumptions; do not mistake a familiar pattern for the answer.
3. Challenge it using [design-space](design-space.md). Which dimensions vary independently? Can rules compose? Can outputs be operated on again (closure)? Which operations depend on order or are not idempotent? Does changing one dimension leak into others (orthogonality)? These properties are not universally required.
4. Classify counterexamples: wrong model, missing necessary information, legitimate boundary, or implementation detail. Add or revise concepts only when evidence supports the first two. If every case needs a special flag, revisit the core. Unrestricted JSON does not prove expressiveness.
5. Use [scope-distillation](scope-distillation.md) to remove concepts and merge overlapping responsibilities; rerun representative cases after removal. Do not implement all future cases.
6. Externalize remaining relationships in a diagram or short types/operation signatures with representative data. Where implementation cost is hard to predict, use [experiment](experiment.md) for a vertical slice. Do not promise unimplemented capabilities.

Examples: promotions. Add-ons and discounts can both transform a cart, but recalculation may need to avoid duplicate gifts, order may change results, and discount rationale may need preserving. These cases clarify rule and output semantics; they do not require a general promotion engine today. In the sleep journal, event time and semantic date differ. Test cross-midnight and uncertain-time cases without forcing every journal entry into a sleep form.

Done: a minimal model explaining representative cases, with explicit boundaries and unresolved risks; each core concept has a reason and example; a feasible implementation path or explicit experiment exists. Deliver a diagram/short types, invariants, counterexamples and rationale, and the next decision. A list of abstract terms or classes is insufficient.

Sources: Evans's DDD Reference (deep modeling and Supple Design); user interview Q1–5 and Q10. The sequence is this pack's synthesis, not empirically validated.
