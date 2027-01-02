# Correction — eliminate recurring mistakes

Trigger: repeated bugs, repeated agent corrections, costly error classes. Inputs: real cases and relevant architecture/guidance.

1. Find evidence and classify errors with [deterministic-correction](../methods/deterministic-correction.md). Identify whether mechanisms match; do not merely add reminder text.
2. Evaluate architecture, types, lint/CI, tests, and documentation. Prefer mechanisms eliminating mistakes at reasonable cost. Remove redundant guidance or wrong APIs first where safe to migrate.
3. Implement within authorized candidate scope. Demonstrate that real past mistakes are blocked and legitimate behavior still works. If execution is unavailable, present a candidate diff and test steps, marked not run.
4. Explain rationale, higher-level mechanisms not chosen, impact, execution location, and rollback. Global rules/authority require approval. Route consequential work-method changes to [evaluation](evaluation.md).

Done: concrete evidence, candidate correction, effectiveness and costs, or explicit pending verification. An undeployed lint is not enforced. Source: pstack Correct; retains adoption authority and proportionality.
