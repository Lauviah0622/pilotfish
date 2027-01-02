# Feature — from design to production delivery

Trigger: add or change product behavior. Inputs: user objective, existing code/design, explicit scope. May start from ambiguous intent but not with unauthorized major implementation.

1. Trace affected paths and project conventions. Choose `ha-design`'s discovery, conceptual-design, experience-design, or architecture based on uncertainty/risk. Do not redo design for sufficiently understood small features. Co-explore areas the human wants to participate in.
2. Use [readiness](../methods/readiness.md) to prepare acceptance criteria, scope, key rationale/invariants, delegated decisions, and plan summary. Investigate or experiment first when important evidence is missing. Major features need explicit approval; an explicit low-risk local feature request authorizes its scope.
3. Use [execution](../methods/execution.md) to decompose blocking steps, parallel/sequential units, shared-state ownership, and per-unit acceptance. Default to one agent; delegate only separable worthwhile work. Persist long-running task state using project conventions.
4. Implement and verify per unit. Investigate exceptions first; adapt designs while preserving core concepts within authority and record rationale. Batch decisions for scope, core semantic, or material risk changes. Avoid incidental additions.
5. Use [verification](../methods/verification.md) to check actual behavior, edge cases, adjacent regressions, architectural conformance, and scope. Run actual UI/interactions where applicable. Disclose missing tools.
6. Prepare the [work-record](../work-record.md) Review Package. Prioritize outcomes, Architecture Diff, Decision Log, remaining items, and actionable human acceptance. External publishing, commit, merge, and deployment require applicable permissions.

Done: approved scope achieved with evidence or unverified/blocked items stated individually; human can inspect and decide. If plan-only, stop at step 2 (read multi-phase-plan if needed). If direction is still under discussion, do not start production code. Sources: pstack Feature; interview Q7–10.
