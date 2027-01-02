# Verification, validation and architectural conformance

Use before delivery, during read-only review, or after design evolution. Inputs: approved baseline, actual changes, acceptance criteria.

1. Map each important acceptance criterion to observable evidence, a check method (test, inspection, analysis, demonstration), and status. Cover success, failure, boundaries, and regression according to risk; green tests do not establish every criterion.
2. Behavior: inspect actual outcomes on the matching surface. Experience: launch an interactive environment, walk representative scenarios, and inspect real screens for visual work. If browser, device, or data is unavailable, mark blocked/not run and provide human steps. Measure performance against a baseline only when relevant to requirements.
3. Architecture: read actual code, call graph, and data flow; do not restate the plan. Map each core concept/invariant to responsibilities, state ownership, interfaces, dependencies, and lifecycle. Record `original design → actual → semantic impact → rationale → evidence`. Classify as equivalent improvement, conforming, deviation, or unknown. Without a design baseline, conformance cannot be established.
4. Scope and completeness: compare changes, non-goals, affected consumers, and missing cases. Identify unauthorized additions, unverified items, and significant risks. If review-only, do not fix; if authorized to fix, re-verify after the fix.
5. Prepare the Review Package: prioritize outcomes, important Architecture Diff and Decision Log entries, remaining risks, and human acceptance. Cite real paths, symbols, commands/results, and versions. Retain retrievable evidence rather than pasting every log. Follow [work-record](../work-record.md). Do not claim a preview is ready if it was not actually prepared.

Example: reorganizing Entry and Revision is not inherently wrong. Verify that identity, revision history, and semantic date commitments still hold, then explain why the new structure is preferable. This example does not claim verification of the existing app.

Done: every consequential criterion has pass/fail/not run/blocked status, traceable evidence, and necessary human decisions. Sources: NASA Systems Engineering Handbook's verification/validation distinction, pstack matching-surface verification, interview Q9–10. Lightweight software practice, not formal NASA compliance.
