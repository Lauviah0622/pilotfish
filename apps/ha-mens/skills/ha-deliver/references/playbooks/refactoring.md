# Refactoring — change structure while preserving behavior

Trigger: reduce reader load, unnecessary abstraction, or duplicate paths. Inputs: existing structure, behavior to preserve, target boundaries.

1. Establish behavior contract (public APIs, observable user behavior, required data compatibility). Use [regression](../methods/regression.md) for characterization tests, snapshots, or replay baselines. Establish an adequate baseline or disclose risk first; compile/lint is not a behavior baseline.
2. Trace actual dependencies and responsibilities. Explain how the target structure reduces complexity. Use `ha-design`'s architecture playbook for core boundary changes. Consider removing dead code, duplicate owners, or valueless wrappers before new abstractions. Use [readiness](../methods/readiness.md) for authorization of consequential changes.
3. Move in small steps using [execution](../methods/execution.md), preserving the baseline at every step. Migrate affected callers. Retain compatibility layers according to public contract and authorization, not a mechanical API-deletion rule. Separate real bugs or new behavior into Bug Fix/Feature; do not silently change the refactor goal.
4. Use [verification](../methods/verification.md) to compare behavior and structure. For larger changes, run old/new equivalence or actual scenario replay. Confirm reader load or invalid states actually decreased; consider reverting if there is no gain.
5. Deliver old-to-new structure, preserved behavior contract, rationale, equivalence evidence, and unverified items.

Done: observable behavior is preserved (or separately and explicitly authorized changes are identified), structural improvement is explainable, and layer count is not the outcome. Source: pstack Refactoring; adapted to retain compatibility and approval boundaries.
