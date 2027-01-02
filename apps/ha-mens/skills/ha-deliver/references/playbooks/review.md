# Review — acceptance and architecture differences

Trigger: inspect completed work, original design vs code, or what the agent changed. Inputs: original intent/design version, actual outcome, available tests and environment. Read-only by default.

1. Obtain original design, scope, invariants, and rationale; trace actual code/diff. Without a baseline, distinguish general review from unconfirmable conformance.
2. Use [verification](../methods/verification.md) to build an evidence matrix covering behavior, actual responsibilities/boundaries/state ownership, experience, scope, and completeness. Use `ha-investigate` for disputed findings; separate unproven defects.
3. Classify architectural differences as conforming, equivalent evolution, deviation, or unknown, with sources and semantic impact. Changed file location alone does not establish conceptual violation.
4. Prepare the [work-record](../work-record.md) Review Package. Prioritize important differences, decisions, open issues, and human acceptance; retain underlying tests and diffs for retrieval. If preview cannot be launched, provide concrete instructions and mark not run.
5. Route corrections to Feature/Bug Fix only with explicit authorization. Review is not repair, merge, or risk acceptance.

Done: verified, unverified, and human-decision items are distinct; evidence is traceable; no unauthorized changes. Sources: interview Q9–10; NASA verification/validation distinction.
