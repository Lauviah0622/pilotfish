# Install Leprechaun in a Target Repository

These instructions are for the agent handling a Leprechaun installation request. Use the target repository and any workflow, pack, or source choices from the request. If the requester started the session in the target repository and did not name another one, use that repository. Make the installation changes there, verify them, and report the result to the requester.

## 1. Inspect the project and copy the base framework

1. Read the target repository's instructions and identify its technology stack and the tasks it wants Leprechaun to support.
2. Locate `apps/leprechaun/src/` in the requested Pilotfish checkout or revision. If the request leaves the source open, use the Pilotfish checkout containing this file. Record the source, revision, and any working-tree changes included in the copy.
3. From `apps/leprechaun/src/`, copy `workflows/`, `assets/`, `registry/`, and `packs/README.md` into `.leprechaun/` at the target repository root. Keep the relative paths. For example, `src/workflows/bug-fix.md` becomes `.leprechaun/workflows/bug-fix.md`. Install individual pack YAML files and skill directories in step 5.

For an existing installation, use the framework path in `leprechaun.yaml` and preserve local changes. Report any differences that need an update decision before replacing files.

Capture Execution creates `.leprechaun/logs/` at the target repository root when it saves its first Execution Log. Preserve existing logs when updating the installation. [Capture Execution](src/skills/capture-execution/SKILL.md)

## 2. Configure the project

Create or update `leprechaun.yaml` at the target repository root during the initial install. Inspect the repository instructions, source layout, and build or dependency files, then choose workflows that match the project's tasks. Follow any explicit workflow choices from the request. Write the resulting configuration directly and preserve existing settings and selections. Include only packs already enabled or installed and enabled with the requester's approval. Use `packs: []` when none are enabled.

```yaml
framework:
  path: .leprechaun

packs: []

workflows:
  - bug-fix
```

This example enables Bug Fix with the repository's existing tools and skills. Workflow IDs map to `workflows/<id>.md` and pack IDs to `packs/<id>.yaml` under `framework.path`. The manifest lists the project's available packs. Each workflow uses the packs relevant to its task. [Pack format](src/packs/README.md) · [Workflow guide](src/workflows/README.md)

## 3. Add an agent entry point

Add or update a short Leprechaun section in the target repository's `AGENTS.md` and preserve its existing project instructions. If Claude Code uses `CLAUDE.md` in this repository, include the shared instructions with `@AGENTS.md` and keep any existing Claude-specific instructions.

```markdown
## Leprechaun

Read `leprechaun.yaml` and open the enabled workflow that applies to the task. Follow the repository's existing instructions for tests, commits, and deliverables.

Read the installed skills linked by the workflow and look up any enabled packs relevant to the task. A workflow link may refer to an optional skill. If the skill is unavailable, use the repository's existing methods and the workflow's templates where applicable. Check that referenced tools are available before relying on them. Report missing capabilities that affect the task.
```

## 4. Ask about packs and skills

Inspect the enabled workflows and the source pack and skill definitions. Identify resources that fit the project's stack and tasks, including skills linked directly by a workflow and skills required by a proposed pack. Check what the project already has before recommending an install.

Once `leprechaun.yaml` and the agent entry point are on disk, ask the requester which resources to install. List each proposed addition by ID, explain why it fits, and name any missing skills required by a pack. If an explicitly requested resource and its dependencies were already authorized, proceed with those additions. Ask separately about any additional resources. If there are no additions to propose, continue without asking.

## 5. Install pack dependencies and enable packs

Use this step for both initial setup and adding packs to an existing installation.

1. Read the definition of each approved pack to be enabled and the installed definitions of any already enabled packs. Resolve each ID in `dependencies.registry` to `registry/<id>.yaml` under `framework.path`. Reuse existing entries. Copy missing entries from the same path under `apps/leprechaun/src/` in the selected source. Report any entry that cannot be resolved.
2. Copy approved skill directories in full to their matching paths under `framework.path`. Once a newly approved pack's Registry entries and required skills resolve, copy its YAML file to `packs/<id>.yaml` under `framework.path` and add its ID to `leprechaun.yaml`. If a dependency is missing or a required skill is declined, leave the new pack out and report the dependency. For an approved skill with no workflow or pack reference, register its path through the project's existing skill mechanism or link it from the Leprechaun section in `AGENTS.md`.
3. Registry YAML files provide tool metadata. Get approval for any external tool installation that the requester has yet to authorize.

## 6. Verify the installation

1. Check that the entry point leads to the manifest and that each enabled workflow and pack resolves to an installed file. For each enabled pack, confirm that every referenced Registry ID resolves to a local `registry/<id>.yaml` and every required skill is installed. Check that all approved skills are installed and identify any workflow skill links that depend on a pending or declined installation.
2. Start a fresh agent session in the target repository and give it a task that matches an enabled workflow. Check that it finds the workflow from the repository instructions, follows the existing project rules, and attempts the first substantive workflow action. For Bug Fix, give the agent a bug report and check whether it attempts the first reproduction step. For Architecture Discussion, ask where a known behavior is implemented and check that the agent traces it to the expected code in a read-only session.
3. Report the source revision, installed path, enabled workflows and packs, installed skills, agent entry point, and verification results to the requester. Include any pending or declined resources, unavailable tools, and checks still pending. Check external tools separately when a selected workflow needs them.
