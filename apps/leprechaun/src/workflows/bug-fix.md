# Bug Fix

Start with a bug report in a target repository. Investigate and propose a plan first. Implement the plan after the requester explicitly authorizes execution.

## Stage 1 — Investigate and Refine the Plan

Read the repository, reproduce the symptoms, run existing checks, and update the tracking records. Leave product code, repository configuration, and test files untouched during this stage.

1. **Read the report and set up tracking.** Read the applicable `AGENTS.md` and identify relevant repository skills. Choose where to track the bug using the guidance below. Record the original report, symptoms, affected entry points, and requested deliverables there. Use relevant repository skills and selected packs for investigation and verification. Check tool availability before relying on a pack. Follow the target repository's instructions where workflow guidance conflicts with its conventions. [Pack format](../packs/README.md)
2. **Reproduce the symptoms and write a report.** Run the reported entry points on the current revision and record the pre-fix baseline in the reproduction report. Record the environment, inputs, data version, exact steps or commands, observed results, and supporting evidence. Compare equivalent inputs when the report spans multiple entry points. Include unsuccessful or blocked attempts and explain what remains unverified. [Reproduction report template](../templates/reproduction.md)
3. **Investigate the current behavior.** Trace each symptom through the relevant code and data. Document findings related to the report and other issues observed during the investigation. For each finding, describe the issue, its evidence and impact, the code scope, and how the current flow produces the observed behavior. Distinguish confirmed findings from hypotheses and record unknowns such as unresolved causes, untraced paths, or missing requirements. [Investigation and fix plan template](../templates/bug-fix-plan.md)
4. **Propose a fix and end the turn.** Use available requirements, contracts, or an independent check to propose the expected behavior. Record the proposed acceptance criteria, files and intended changes, and regression tests to add. Share the plan and reproduction evidence with the requester, including any tradeoffs or follow-up issues. End the turn after sharing the proposal. When the requester asks for more investigation or changes to the plan, revise the same record and end the turn again.

## Stage 2 — Execute the Approved Plan

Start only when the requester explicitly tells you to execute an identified plan, for example, “Implement this plan.” Record the authorization and the approved plan revision in the tracking record so another session can resume. A bug report or feedback on the proposal starts or continues Stage 1. If new evidence invalidates the plan's assumptions or requires changes to the agreed scope or acceptance criteria, pause implementation and return to Stage 1 for a revised proposal.

1. **Add regression coverage and fix the bug.** Add the agreed regression checks and demonstrate that they detect the reported problem before the fix. Implement the approved changes, then rerun the checks. Include additional findings only when the requester authorized them as part of the plan. Follow the target repository's commit conventions, including separate test and fix commits where required.
2. **Verify the fix.** Repeat the steps in the reproduction report with the same inputs and data, and run relevant existing tests. Check each approved acceptance criterion against the agreed behavior. Record the expected and observed results, evidence, and pending checks in the acceptance report. [Verify Acceptance](../skills/verify-acceptance/SKILL.md)
3. **Hand off.** Answer the original report in language suited to the requester. Link to the issue or tracking folder and summarize the cause, fix, measured impact, verification evidence, and findings deferred with their reasons. Include any additional records the target repository requires.

## Where to Track the Bug

- **The project uses a task tracker such as Jira or Linear.** Use the existing issue for the bug, or follow the project's convention for opening one. Record or link the reproduction report, investigation and fix plan, approval, and acceptance report on the issue.
- **The project has no task tracker.** Create or reuse one folder per bug. Follow the repository's convention or default to `docs/bug-fixes/<issue-id-or-slug>/`. Use the investigation and fix plan template in `README.md`. Save the pre-fix report as `reproduction.md` and the verification results as `acceptance.md`. Link both from `README.md`, including any records the repository requires elsewhere.

## Target Repository Setup

Place a versioned copy of this workflow in the target repository and add a reference to it in the applicable `AGENTS.md`. Keep the linked templates and skill available at their referenced paths or update the links to equivalent resources. To start Stage 1, point the agent to the bug report. To start Stage 2 from another session, point the agent to the tracked plan and explicitly authorize that revision. Use the agent's existing mechanism for loading repository skills.
