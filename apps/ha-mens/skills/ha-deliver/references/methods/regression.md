# Regression evidence and TDD

Use when a bug has a cheap, reliable executable reproduction or a refactor needs a behavioral baseline. Inputs: confirmed expected behavior, original failure, relevant test environment.

1. Choose the smallest test, script, or browser interaction that observes the original issue; prefer an existing harness. Record original version, command, inputs, and failure predicate. If TDD was explicitly requested, still disclose any feasibility constraints.
2. Run the check before the production fix. It must fail for the intended reason, not an invalid fixture/environment. If already passing, revise the reproduction hypothesis; do not claim failing-before evidence.
3. Make the smallest root-cause-backed fix. Do not weaken assertions or change expectations merely to pass. Rerun the same check and important adjacent regressions. For refactoring, compare unchanged behavior before and after rather than fail-to-pass.
4. If no reasonably cheap test exists, use the closest meaningful evidence (e.g. interaction recording, runtime logs, replay). Retain unverified items. Do not introduce extensive brittle mocks or unrelated fixture churn just to satisfy a procedure.

Done: concrete failure and passing-after evidence on the same surface, or explicit substitute/incomplete verification. Tests prove only the scenarios they cover. Sources: pstack TDD, Bug Fix, Refactoring. No mandatory commit or specific tool.
