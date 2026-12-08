# Install Leprechaun in a Target Repository

These instructions are for the agent handling a Leprechaun installation or update request. Use the requested target repository and Pilotfish source. If the request names no target, use the repository where the session started. Use Node.js 22 or later and install the dependencies in the Pilotfish checkout with pnpm before running the CLI. See the [CLI prerequisites](README.md#command-line).

## 1. Inspect the project and source

1. Read the target repository's instructions and identify its stack and the tasks it wants Leprechaun to support. Check for `leprechaun.yaml` and read any existing Pack selections.
2. Use `leprechaun.js` from the Pilotfish checkout containing this file. Its default source is the adjacent `src/` directory. Use `--source` with the resource directory of another requested checkout or revision. Record the source revision and whether the source includes working-tree changes.

## 2. Install or update

Use `install` for a fresh install. It copies all bundled Workflows and Skills and enables them by default. Use `--workflow ID` or `--skill ID` for explicit selections. Use each option once per selected ID. Pass explicitly requested Packs with `--pack ID`.

```sh
node /path/to/pilotfish/apps/leprechaun/leprechaun.js install --target /path/to/project
```

The script adds the Leprechaun entry point to `AGENTS.md` while preserving project instructions. If the repository uses `CLAUDE.md` for Claude Code, include the shared instructions with `@AGENTS.md` and keep any existing Claude-specific instructions.

For a Codex target, pass `--agent codex` during installation to register the Capture Execution Stop hook. Use `install --agent codex` to add it to an existing installation. Use the agent explicitly named by the requester, or the current agent when installing from a session that will use the target. Report if `jq` is unavailable and ask the requester to review the hook in `/hooks`. [Codex Stop hook setup](README.md#command-line)

Use `update` to refresh an existing installation. It uses the existing `framework.path`, overwrites matching resource files, and preserves the enabled lists. All bundled Registry entries are refreshed, including entries unused by a Pack. Read the overwrite policy before running the command. [Update behavior](README.md#command-line)

```sh
node /path/to/pilotfish/apps/leprechaun/leprechaun.js update --target /path/to/project
```

## 3. Select Packs

Inspect the source Pack definitions and the installed selections. Explain why each additional Pack fits the project and ask which to enable. Treat Packs explicitly requested for installation as selected. Add each approved Pack with `--pack ID`, which may be repeated. The script checks Registry and Skill dependencies before enabling the Packs.

```sh
node /path/to/pilotfish/apps/leprechaun/leprechaun.js install --target /path/to/project --pack frontend
```

Registry entries describe third-party tools. Get approval for any external tool installation the requester has yet to authorize.

## 4. Verify the installation

1. Run `node /path/to/pilotfish/apps/leprechaun/leprechaun.js check --target /path/to/project`. Check that the agent entry point leads to the manifest and that Pack selections match the requester's choices.
2. Start a fresh agent session in the target repository and give it a task that matches an enabled Workflow. Check that it finds the Workflow from the repository instructions and attempts its first substantive action. For Architecture Discussion, ask where a known behavior is implemented and check that the agent traces it to the expected code in a read-only session.
3. Report the source revision, installed path, enabled Workflows, Skills, and Packs, agent entry point, and verification results. Include pending Pack choices, unavailable tools, and checks still pending. Check external tools separately when the chosen Workflow needs them.
