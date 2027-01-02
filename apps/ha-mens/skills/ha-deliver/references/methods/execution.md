# Execution decomposition and exceptions

Use for authorized implementation or multi-phase planning. Inputs: approved scope, design invariants, acceptance criteria, and known environment.

1. Split the outcome into the smallest independently verifiable units. Record each unit's dependencies, ownership boundary, and completion evidence. Do blocking work first (e.g. data contract, reproduction, migration baseline). A short plan suffices for small tasks; do not assume parallelization is beneficial.
2. Parallelize only disjoint writes, independent investigations, or independent candidates. First see whether shared state can be separated; use one owner or serialize genuinely shared invariants and migrations. Delegation requires common grounding, scope, outputs, and acceptance criteria. Do not assume subagents, additional models, or background execution are available.
3. Implement and check each unit. Update the plan, completed/next/blocked status, and evidence references. Persist only substantial work; reuse an existing issue tracker. Commit count is not a measure of completion.
4. When deviation arises, investigate cause, cost, semantics, and risk first. If equivalent or more faithful to the concept, reversible, and authorized, adapt and record consequential rationale. If invariants would be violated, scope expanded, cost/risk materially increased, or action irreversible, pause the affected unit and present evidence, options, recommendation, and the smallest approval question. Continue unaffected work only when safe.
5. Verify using [verification](verification.md). Before stopping or switching sessions, retain current state, versions, approved scope, next steps, and gaps. Commit, push, merge, and deploy require applicable user and environment authorization; the playbook does not grant it.

Done: every in-scope unit has status and corresponding evidence; consequential deviations are traceable; no silent expansion of authority. Sources: pstack Feature, Multi-phase Plan; Anthropic orchestrator-workers; interview Q7–10. Adapted for proportionate delegation and exception management.
