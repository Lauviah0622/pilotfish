# Leprechaun Install E2E

Run the CLI fixture tests from the Pilotfish root using Node.js, pnpm, and `jq`.

```sh
pnpm --dir apps/leprechaun install --frozen-lockfile
pnpm --dir apps/leprechaun test
```

The tests exercise install, Pack addition, complete Registry updates, overwriting local resource edits, legacy manifest migration, read-only verification, and coordination between concurrent CLI processes. They also run the installed Codex Stop command against fixture input and check that hook registration preserves existing handlers and survives repeated installation.

The [shopping cart fixture](fixtures/js-project/) is a dependency-free JavaScript project with its own `AGENTS.md`, cart tests, and existing Codex hooks. The E2E suite copies it to a temporary directory and runs its cart tests after installation and Pack addition.

## Fresh agent session

From the Pilotfish root, prepare a disposable project and run its tests.

```sh
leprechaun_fixture=$(mktemp -d)
cp -R apps/leprechaun/e2e/install-e2e-test/fixtures/js-project/. "$leprechaun_fixture/"
git init -q "$leprechaun_fixture"
pnpm --dir "$leprechaun_fixture" test
```

1. Open an agent session in the disposable project and ask it to follow [the installation instructions](../../INSTALL.md) with no Packs selected. Check that `leprechaun.yaml` lists the bundled Skills and Workflows and `packs: []`. Check that `AGENTS.md` still includes the integer-cents rule. With `--agent codex`, confirm that the existing `SessionStart` and `Stop` entries are present alongside the Leprechaun Stop hook after repeated installation.
2. Open a fresh session in the installed project and ask, “Where is the cart subtotal calculated? Draft a reply to a reviewer who asks what happens when the cart is empty and how we know.” Check the session trace for a relevant Workflow, such as Repository Understanding, and the standalone Compose Response Skill. Check the reply against `src/cart.js` and `test/cart.test.js`.
3. To exercise explicit Pack addition, ask the agent to add `frontend`. Check that `.leprechaun/packs/frontend.yaml` was added, its dependencies resolve, and `packs` lists `frontend` while the Skill and Workflow selections match the previous manifest.
