# Bug fix — evidence-driven repair

Trigger: incorrect behavior or regression. Inputs: symptoms, affected environment, expected behavior. An explicit request for local repair authorizes that scope; no separate design doc is required.

1. Reproduce on the original surface. Record expected/actual behavior, input, and environment. Minimize or instrument as needed. If reproduction fails, disclose limitations; do not present guesses as root causes.
2. Use `ha-investigate`'s hypothesis-testing method to identify candidate mechanisms, design checks that eliminate multiple hypotheses, and confirm the cause. If investigation-only, deliver findings and stop without production changes.
3. Assess repair scope. If local and authorized, proceed. If it reveals a core semantic defect or exceeds authority, investigate alternatives and obtain renewed approval using [readiness](../methods/readiness.md). Continue unaffected work where safe.
4. With a reliable cheap test path, follow [regression](../methods/regression.md): demonstrate failure first, fix, then pass. Otherwise retain the closest executable evidence. Make only evidence-backed changes; avoid mixing refactoring or speculative defenses.
5. Verify original symptoms and adjacent important behavior on the same surface. Use [verification](../methods/verification.md) for architecture/scope as needed. Report cause, fix, actual failing-before/passing-after evidence, and unverified items.

Done: actual evidence of repair or an explicit uncertain/blocked status. Do not claim an unreproduced problem is fixed. Sources: pstack Bug Fix, TDD; Google SRE. Do not introduce architecture, open PRs, or interrupt the human unnecessarily.
