---
name: verify-acceptance
description: Verify an implementation against agreed acceptance criteria and record evidence for each criterion. Use at feature handoff or when rechecking reported acceptance results.
---

# Verify Acceptance

Use the agreed acceptance criteria. For each criterion, run a test or perform an action that makes the expected behavior observable. Record the command or steps, the environment, and the result you observed. If you use a screenshot or log as evidence, include its link or path when available.

Assign one result to each criterion.

- **Passed** · You observed the expected behavior.
- **Failed** · The observed behavior differed from the criterion. Record enough detail to reproduce the difference.
- **Pending verification** · The available evidence is insufficient. Explain which environment, tool, or action is needed.

Preserve the criterion IDs and wording. If a criterion needs to change, explain why and let the person who requested the feature decide. A passing test or successful build provides evidence only for the criteria it covers. After a fix, rerun the affected checks and update their results.

Record verification in the location specified by the workflow. By default, create or update `acceptance.md` alongside the specification. Use the template to record the criterion ID, result, and evidence for each check. [Acceptance report template](../../templates/acceptance.md)

## Evidence Requirements

- Evidence must directly demonstrate the acceptance
  criterion.
- Record the expected and observed behavior.
- Distinguish mocked behavior from integrated behavior.
- Code inspection alone does not establish runtime
  behavior.
- Missing or insufficient evidence must be marked
  as Pending verification.

## Re-verification

- Record the verified implementation revision
  or working-tree snapshot.
- After a fix, re-run affected acceptance criteria
  and relevant regression checks.
- Do not present stale evidence as current evidence.

## Completion

- Passed requires sufficient supporting evidence.
- Failed means observed behavior violates the criterion.
- Pending verification means the criterion has not
  been sufficiently demonstrated.
- Do not declare the task fully verified while any
  required criterion is Failed or Pending verification.
