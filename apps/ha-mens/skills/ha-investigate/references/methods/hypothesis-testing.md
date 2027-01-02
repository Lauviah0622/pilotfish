# Hypothesis-driven debugging and interrogation

Use for bug root causes, design defects, or counterexample investigation. Inputs: expected vs actual behavior, reproduction conditions, relevant system paths.

1. Reproduce and record concrete inputs, environment/version, expectations, and actual result. Minimize to an observable case. If not reproducible, retain uncertainty and try safe instrumentation or an alternative environment; do not claim a proven cause.
2. Use [evidence-tracing](evidence-tracing.md) to understand the intended flow. List distinguishable hypotheses with predicted observations and falsifiers.
3. Prefer cheap checks that eliminate the most plausible hypotheses: inject known inputs at boundaries, inspect before/after state, or bisect event paths or versions. Do not change multiple variables at once and hope.
4. Update hypotheses as supported, refuted, or unknown. Revert temporary changes motivated by refuted hypotheses. If the mechanism remains unproven, do not present guesses as fixes; conditional mitigation may be offered.
5. For defect review, partition independent investigations when risk warrants it. Every defect needs a trigger, expected and actual behavior, source location, and impact. Deduplicate equivalent findings across workers. Possibility is not proof.

Done: an evidence-supported mechanism or confirmed defect, or a clearly unresolved question. Deliver minimal repro, hypotheses/checks, actual observations, impact, and recommendation. Investigation and repair authorization are separate. Sources: Google SRE Effective Troubleshooting; pstack Bug Fix / Interrogate; interview preference for systematic enumeration and proactive evidence.
