# Multi-phase plan / resume — resumable multi-stage work

Trigger: long tasks, migrations, multi-PR dependencies, cross-session work, or plan-only requests. Inputs: objective, scope, design, uncertainty, and acceptance criteria.

1. A short plan suffices for obvious single-file changes. Investigate/prototype consequential unknowns first. Use [readiness](../methods/readiness.md) to reconstruct the contract and required approvals. Creating a plan grants no authority.
2. Use [execution](../methods/execution.md) to build a dependency graph with units, prerequisites, owners, permitted change boundaries, completion evidence, and expected reviewer/human gates. For high-risk migrations, specify baseline, recovery/rollback, and safe stopping points.
3. Use [work-record](../work-record.md) to retain plan/state: completed work, next executable unit, unapproved actions, key decisions, evidence paths. Retain only necessary information rather than all logs.
4. Plan-only: return summary, dependencies, risks, acceptance, and stop. Execute units only after explicit authorization; update status from evidence and pause only at necessary gates.
5. On resumption, inspect actual git/worktree state, completed evidence, original authority, and open decisions; do not mistake an old plan for current state. Adapt the plan if the baseline changed; obtain renewed approval for material scope/risk changes.

Done: another agent can safely resume without repeating verified work; each phase has observable completion conditions; plan-only causes no unauthorized changes. Sources: pstack Multi-phase Plan and Session Pickup concepts. Not bound to a specific PR or task-management tool.
