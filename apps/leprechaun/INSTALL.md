# Install Leprechaun in a Target Repository

These instructions are for the agent handling a Leprechaun installation request. Use the target repository and any workflow, pack, or source choices from the request. If the requester started the session in the target repository and did not name another one, use that repository. Make the installation changes there, verify them, and report the result to the requester.

## 1. Copy the framework

1. Read the target repository's instructions and identify its technology stack and the tasks it wants Leprechaun to support.
2. Locate `apps/leprechaun/src/` in the requested Pilotfish checkout or revision. If the request leaves the source open, use the Pilotfish checkout containing this file. Record the source, revision, and any working-tree changes included in the copy.
3. Copy only the contents of `apps/leprechaun/src/` into `.leprechaun/` at the target repository root. Keep the directory structure so relative links between workflows, skills, packs, registry entries, and templates resolve. For example, `src/workflows/bug-fix.md` becomes `.leprechaun/workflows/bug-fix.md`.

If `.leprechaun/` already exists, compare it with the selected source and preserve existing changes. Report any differences that need an update decision before replacing files.

## 2. Declare the project's workflows and packs

Create or update `leprechaun.yaml` at the target repository root. Select workflows for the tasks the project wants to support and packs that provide resources relevant to its stack. Use IDs from the installed files and retain existing selections when adding new ones.

```yaml
framework:
  path: .leprechaun

packs: []

workflows:
  - bug-fix
```

This example enables Bug Fix with the repository's existing tools and skills. Workflow IDs map to `workflows/<id>.md` and pack IDs to `packs/<id>.yaml` under `framework.path`. The manifest lists the project's available packs. Each workflow uses the packs relevant to its task. [Pack format](src/packs/README.md) · [Workflow guide](src/workflows/README.md)

## 3. Add an agent entry point

Add a short section to the target repository's `AGENTS.md` and preserve its existing instructions. If Claude Code uses `CLAUDE.md` in this repository, include the shared instructions with `@AGENTS.md` and keep any existing Claude-specific instructions.

```markdown
## Leprechaun

For development and repository architecture tasks, read `leprechaun.yaml` and open the enabled workflow that applies to the task. Follow the repository's existing instructions for tests, commits, and deliverables.

Read the skills linked by the workflow and look up any packs relevant to the task. Check that referenced tools are available before relying on them. Report missing capabilities that affect the task.
```

## 4. Verify the installation

1. Check that the entry point leads to the manifest and that each selected workflow and pack resolves to an installed file. Follow workflow links and pack references to confirm the corresponding local resources are present.
2. Start a fresh agent session in the target repository and give it a task that matches an enabled workflow. Check that it finds the workflow from the repository instructions, follows the existing project rules, and attempts the first substantive workflow action. For Bug Fix, give the agent a bug report and check whether it attempts the first reproduction step. For Architecture Discussion, ask where a known behavior is implemented and check that the agent traces it to the expected code in a read-only session.
3. Report the source revision, installed path, selected workflows and packs, agent entry point, and verification results to the requester. Include any unavailable tools or checks still pending. Check external tools separately when a selected workflow needs them.
