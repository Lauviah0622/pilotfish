# Risk-driven readiness and authority

Use before implementation handoff or material scope/design changes. Inputs: known objective, design artifacts, project rules, user instructions.

1. Reconstruct objective, scope/non-goals, design intent and rationale, invariants/current design/preferences/delegated decisions, observable acceptance criteria, and necessary permissions. Use [work-record](../work-record.md) proportionately; a paragraph suffices for a small fix.
2. Assess uncertainty by impact and rollback cost. Prioritize unknowns affecting product semantics, data safety, or long-term architecture. Resolve checkable details independently; delegate reversible implementation details. Investigate or run safe experiments for high-risk unknowns. Do not require every field to be filled.
3. Establish a credible verification path: target behavior, actual environment, important edge cases, architectural invariants, and human experience. If the environment is unavailable, disclose limitations and substitute evidence; do not mark it as passed.
4. Give a readiness verdict: ready (still requires applicable authorization), ready with explicit delegated uncertainty, or not ready (list only decision-changing gaps). Neither agreement during discussion nor the agent's verdict is authorization.
5. Present an approval summary and plan for major features or core changes. An explicit request for a low-risk local change authorizes that scope. If asked only to investigate or plan, stop at that deliverable. Obtain applicable permission for external or irreversible actions.

Done: explain why work can start, who owns remaining uncertainty, and what authorization is required. If blocked, present one consolidated set of decision questions. Sources: Fairbanks's risk-driven architecture (extended here to human–agent handoff); interview Q7–10.
