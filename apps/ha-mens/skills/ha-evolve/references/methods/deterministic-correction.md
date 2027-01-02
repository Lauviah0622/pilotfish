# Prevent recurring mistakes

Use for identifiable recurring mistakes or a single high-impact failure. Inputs: real error evidence, existing constraints, tools.

1. Group errors by shared mechanism, recording at least two cases or one high-severity incident with rationale. Similar wording does not establish a common root cause. Distinguish local implementation, project architecture, shared workflow, and model capability issues.
2. Start at the highest layer that eliminates the mistake at proportionate cost: eliminate wrong APIs/single state owner; types/constraints; lint/CI/scripts; behavioral tests; natural-language rules only for remaining judgment. Not every small error warrants architectural redesign. Remove redundant guidance when possible.
3. Demonstrate that the candidate mechanism catches a real past mistake or the closest reproduction. Test that legitimate changes remain possible. Explain where checks run, how error messages point to the correct path, maintenance cost, and rollback.
4. For things not deterministically checkable (e.g. taste or learning preferences), use counterexamples, cases, or clearer judgment guidance; never claim enforcement. Distinguish proposed rules from running enforcement.
5. Implement in an authorized candidate copy/branch and preserve evidence. Global adoption and authority changes require human approval. Track which mechanisms replace which rules to avoid persistent duplication between docs and tooling.

Done: root cause, candidate correction, checks of real failures and valid cases, cost/risk, and adoption recommendation. Source: pstack Correct (architecture, types, lint, tests, docs priority); adapted for proportionality and explicit authorization.
