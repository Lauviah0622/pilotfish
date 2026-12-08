# Node.js Migration Acceptance Report

- **Specification** · Approved migration of the Leprechaun CLI and install E2E to JavaScript with pnpm.
- **Verified implementation** · Working tree based on `0db96b7`.
- **Verification date** · 2026-12-08.
- **Environment** · macOS arm64, Node.js 22.15.0, pnpm 10.14.0, and jq 1.8.1. CLI fixtures ran in temporary target directories.

## Acceptance Criteria

### AC-01 · Run the CLI and E2E with Node.js and pnpm

- **Result** · Passed.
- **Verification** · Ran `pnpm install --frozen-lockfile` and `pnpm test` from a fresh copy of the package in a temporary directory. The dependency install succeeded and all 11 tests passed. The documented default-target command, `node apps/leprechaun/leprechaun.js check`, also succeeded from the Pilotfish root.

### AC-02 · Preserve install, update, and read-only check behavior for existing installations

- **Result** · Passed.
- **Verification** · Ran Ruby and Node against equivalent fixtures with `install --agent codex --pack frontend`, `install --pack flutter`, `update`, and `check`. CLI output, parsed manifest values, and resource, agent instruction, and hook file bytes matched at each step. Node then ran `update` and `check` on the Ruby-installed fixture and preserved the original manifest bytes. The E2E suite also verified legacy manifest edits and invoked the installed shell hook with fixture input.

### AC-03 · Preserve process coordination

- **Result** · Passed.
- **Verification** · The E2E suite confirmed that `check` waits on an exclusive directory lock, that `update` waits on a shared lock, and that `check` can complete while another reader holds a shared lock. The target snapshot stayed identical after the lock test. Two parallel Pack installs retained both selections and passed `check`.

### AC-04 · Install Leprechaun in a runnable JavaScript fixture

- **Result** · Passed.
- **Verification** · Ran `pnpm --dir apps/leprechaun/e2e/install-e2e-test/fixtures/js-project test` and `pnpm --dir apps/leprechaun test`. Both cart tests and all 11 CLI E2E tests passed. After installation and Pack addition, the E2E confirmed that the cart source, tests, package scripts, and existing hooks were preserved, that the project instructions preceded the new Leprechaun instructions, and that `compose-response` was installed. The Codex installation case copied the same fixture and verified hook merging and idempotence.

### AC-05 · Discover and use the installed Skill in a fresh agent session

- **Result** · Passed.
- **Verification** · In a fresh read-only Codex session on a temporary fixture installed with `--agent codex` and an empty Pack list, a reviewer question prompted the agent to read the manifest, Repository Understanding, and the standalone Compose Response Skill. The session ran both cart tests and drafted a reply citing the actual subtotal implementation and the empty-cart assertion. The session completed. Trace ID `01a25641-9b46-7692-875c-790fbc62430b`.

## Handoff

- **Verification summary** · Five criteria passed on macOS arm64. Codex hook verification exercised registration and the installed shell command with fixture input. The fresh Codex session verified Workflow and Skill discovery.
- **Human acceptance** · Pending human review.
