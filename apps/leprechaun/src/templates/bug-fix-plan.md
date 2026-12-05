# Bug Investigation and Fix Plan

Use this template on the tracked issue or in the bug folder's `README.md`. Repeat the finding fields for each issue and keep the plan revision current when the proposal changes.

- **Bug report** · <issue ID or link to the original report>
- **Reported problem** · <symptom, affected entry point, and expected behavior if known>
- **Reproduction report** · <link to the report and baseline evidence>
- **Investigated revision** · <commit or working-tree snapshot>
- **Plan revision** · <revision number or link to the plan's version>
- **Execution approval** · <pending or link to the requester's instruction to execute this revision>

## Investigation

### Findings Related to the Reported Bug

- **Issue** · <what was found, how it relates to the reported symptom, evidence, and confidence in the cause>
- **Code scope** · <repository-relative paths, functions, methods or classes, and the smallest relevant line ranges at the investigated revision>
- **Current flow** · <how the entry point reaches the relevant code, how data and decisions move through it, and where the observed behavior arises>
- **Impact** · <confirmed or suspected users, entry points, versions, or data affected, with counts and measurement method when available>

### Other Issues Observed

- **Issue** · <what else was observed, supporting evidence, and any suspected connection to the report>
- **Code scope** · <repository-relative paths, functions, methods or classes, and the smallest relevant line ranges at the investigated revision>
- **Current flow** · <how the affected path works today and where the issue was observed>
- **Impact** · <confirmed or suspected impact and supporting evidence>

## Unknowns

- <unresolved question, why it matters to the diagnosis or fix, and the evidence or check needed to resolve it>

## Proposed Fix

Describe the proposed behavior, its basis, which findings the plan addresses, and any tradeoffs or open decisions that affect the plan.

### Proposed Acceptance Criteria

- **AC-01** · <observable expected behavior, the conditions where it applies, and how to verify it>

### Proposed Change Scope

| Repository-relative file | Planned change |
| --- | --- |
| <existing or new file> | <behavior to change or add and the finding it addresses> |

### Tests to Add

| Test file or location | Scenario and inputs | Expected result and how the pre-fix behavior fails | Acceptance criterion |
| --- | --- | --- | --- |
| <planned test location> | <entry point, setup, and action> | <assertion and observed or expected baseline failure> | AC-01 |
