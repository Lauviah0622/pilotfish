# Leprechaun Install E2E

Run the CLI fixture tests using Ruby, Minitest, and `jq`.

```sh
ruby apps/leprechaun/e2e/install-e2e-test/install_test.rb
```

The tests exercise install, Pack addition, complete Registry updates, overwriting local resource edits, legacy manifest migration, and read-only verification. They also run the installed Codex Stop command against fixture input and check that hook registration preserves existing handlers and survives repeated installation.

## Fresh agent session

1. Start with a fresh web frontend fixture repository that already has a project instruction in `AGENTS.md`. Ask the agent to follow [the installation instructions](../../INSTALL.md) without specifying a pack.
2. When the agent proposes `frontend`, decline it. Compare `.leprechaun/skills/` and `.leprechaun/workflows/` with the source directories. Check that `leprechaun.yaml` lists every bundled skill and workflow ID, that `packs: []` is present, and that no pack YAML was copied. Check that the original project instruction is still present.
3. Ask the agent to add the `frontend` pack. Check that only `frontend.yaml` was added to `.leprechaun/packs/`, that its dependencies resolve, and that `packs` lists `frontend`. Compare the skill and workflow lists with the previous manifest.
4. In a fresh agent session, ask where a known fixture behavior is implemented. Check that the agent discovers the Architecture Discussion workflow and traces the answer to the fixture code. Ask it to draft a reply to a review comment and check that it discovers and reads Compose Response from the manifest without a pack or workflow reference.
