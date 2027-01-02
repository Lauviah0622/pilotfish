---
name: ha-deliver
description: "Plan and deliver authorized features, bug fixes, refactors, multi-phase work and review; prepare architecture differences, decision records and evidence; resume interrupted work."
---

# Deliver

Own planning, details, verification, and delivery preparation. Perform only authorized work: do not implement during plan-only or review-only work. Obtain approval of the contract and plan summary for major features or core changes; an explicit request for a low-risk local change authorizes that change. Agreement on a design direction is not authorization. Preserve important intent and invariants; adapt equivalent designs within authorization. Investigate before escalating changes to scope, core semantics, or material risk. Default to one agent; delegate when supported and worthwhile. Surface Architecture Diff, Decision Log, limitations, and human acceptance steps; keep underlying evidence retrievable. Commit, push, merge, and deploy require their applicable authorization.

## Select a playbook by intent

- [feature](references/playbooks/feature.md): add or change product behavior
- [bug-fix](references/playbooks/bug-fix.md): fix known or undiagnosed incorrect behavior
- [refactoring](references/playbooks/refactoring.md): change structure while preserving behavior
- [multi-phase-plan](references/playbooks/multi-phase-plan.md): plan-only, multi-phase or cross-session work
- [review](references/playbooks/review.md): acceptance, read-only review, architecture differences

## Read a method for a single activity

- [readiness](references/methods/readiness.md): handoff, risk, authorization
- [execution](references/methods/execution.md): dependencies, exceptions, resumption
- [regression](references/methods/regression.md): TDD and behavioral baselines
- [verification](references/methods/verification.md): actual outcomes and architectural conformance

- [work-record](references/work-record.md): long-running work records and Review Package.
