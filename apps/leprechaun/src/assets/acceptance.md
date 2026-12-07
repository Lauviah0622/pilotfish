# Acceptance Report

Use this template in the location specified by the workflow. By default, save it next to the specification as `acceptance.md`. Replace the placeholders and repeat the criterion section for each agreed acceptance criterion.

- **Specification** · <path or link to the agreed specification>
- **Verified implementation** · <commit or working-tree snapshot>
- **Verification date** · <YYYY-MM-DD>
- **Environment** · <relevant platform, services, versions, and test data>

## Acceptance Criteria

### AC-01

- **Criterion** · <copy the agreed wording>
- **Result** · <Passed / Failed / Pending verification>
- **Expected behavior** · <what the check should demonstrate>
- **Observed behavior** · <what actually happened, or what could not be observed>
- **Verification** · <command or reproduction steps, including any mocks or live services used>
- **Evidence** · <test output, screenshot, log, or other result that demonstrates the criterion>
- **Follow-up** · <for failures, the discrepancy to fix; for pending checks, what is needed to verify>

## Handoff

- **Change summary** · <what was implemented>
- **Verification summary** · <passed, failed, and pending counts or criterion IDs>
- **Human acceptance** · Pending human review

When a fix affects an earlier check, rerun that check and update its evidence and the verified implementation. Report the task as fully verified only when all required criteria have passed. The requester records the final acceptance decision.
