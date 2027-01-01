# Leprechaun

Leprechaun gives you a workflow for taking a feature from specification to acceptance with the agent you already use. Agree on acceptance criteria with the agent, let it implement the feature and run the available checks, then decide whether to accept the work based on the evidence.

For the internal Pilotfish trial, see the [M1 implementation plan](docs/implementation-plan.md) and [collaboration proposal](docs/README.md).

## Adopt methods in a project

Install the package once using Node 22+ and pnpm. From the Leprechaun package directory, run the first two commands below. Then switch to your project root and run the last two.

```sh
pnpm install --frozen-lockfile
export PATH="$PWD/bin:$PATH"
leprechaun init
leprechaun status
```

Keep the package and its Node dependencies together. If the shell cannot find the command, check `command -v leprechaun` and add the absolute package `bin` directory to PATH in that shell. Select 3 for Task Management alone. The preview includes the agent entry, manifest, method guides and discoverable `.agents/skills/leprechaun-*/SKILL.md` for selected methods. Keep project rules in `docs/leprechaun/local.md`. If the target ignores `.agents/`, rerun init after checkout to rebuild the skills. Review any conflicts before confirming.

Task Management uses the CLI's own TaskNotes helper with uv, Python 3.11+ and PyYAML 6. It can run without Obsidian. The first run may require dependency downloads. If uv is missing, install it and add it to PATH. For offline use, set `UV_OFFLINE=1` and choose a Python version with a cached PyYAML wheel using `UV_PYTHON`. If the cache is unavailable, run the first status check with registry access. Check the actual task and archive paths before writing.

```sh
leprechaun status
leprechaun tasks list --all --query "Review access"
leprechaun tasks create "Review access"
leprechaun tasks read "<returned ID>"
```

Create only if authorized and the search found no matching task. The default task directory is `docs/tasknotes`. Existing TaskNotes settings supply the paths. Without the plugin, set `taskNotes: { tasksFolder: tasks, archiveFolder: tasks/archive }` in `leprechaun.yaml` to reuse a project directory. Conflicting settings stop the command. Changing a path does not move existing notes. Run `leprechaun tasks --help` for the other operations.

To set a prerequisite, read both tasks first. Supply the complete list of prerequisite IDs in `blockedBy` and read both tasks again to verify the relationship. Use an empty array to clear it. Keep acceptance-only conditions in the task body.

```sh
leprechaun tasks update "<task ID>" --fields '{"blockedBy":[{"uid":"<prerequisite ID>"}]}'
```

### What the preview writes

The CLI manages the adoption block in `AGENTS.md`, the `adoption` list in `leprechaun.yaml`, the selected guides and `docs/leprechaun/migration.md`. Keep custom instructions in `docs/leprechaun/local.md`. Existing rules and other manifest keys belong to the project. The CLI can regenerate the Skill files from the selected methods. If an edited guide conflicts, compare the two versions in the preview and preserve your local rule before retrying.

The project owns its journal, task files and `docs/leprechaun/continuation.md`. Initialization creates none of these. For an existing journal, specify its location in the local rules. If several journals or task directories are plausible, choose the intended location before writing. For tasks, set the path as above and verify it with `status`. A TaskNotes plugin setting that disagrees with the manifest must be reconciled before use.

### First session

Open a new session at the project root. The agent can use a matching Skill or follow `AGENTS.md` to the relevant Markdown guide. Each row can be used independently. Only Task Management requires uv and Python. Git is optional for comparing revisions. Without version evidence, report the visible workspace state.

| Method | Input and tools | Try this | Expected result |
| --- | --- | --- | --- |
| 1 Collaboration | Project rules and the request | Discuss the scope of this change only. | A proposal, no files written. |
| 2 Journal | Discussion and existing journal, if any | Record our decision in the existing journal. | One journal entry. Ask for the location if unclear. |
| 3 Task Management | CLI and TaskNotes settings or defaults | Use the commands above. | One new task after authorization, readable by ID. |
| 4 Progress Sync | Matching task and evidence | Sync progress from existing evidence. | Update only supported progress, retain pending checks. |
| 5 Session Handoff | Tasks or a continuation index | What did we organize last time? What comes next? | Read-only answer with active work first, a one-sentence backlog and source links. |

For a scoped migration, create a sample `docs/todos.md` with a `## Release` section containing `- [ ] Check the release notes`. Select 3 and 5, then ask a fresh session:

> Follow AGENTS.md and docs/leprechaun/migration.md. Migrate only the Release section of docs/todos.md. Report the continuation index and any unresolved items.

Check for one task and an index entry pointing back to the source. The source and other sections stay intact. Repeat the request and check that the same task ID is reused. Without Task Management, only the index is updated.

## Pilotfish personal trial

From the Pilotfish repository root on the Goal 2 branch, use Node 22+ with the dependencies described below. Run the install line only if dependencies are missing.

```sh
pnpm --dir apps/leprechaun install --frozen-lockfile
PATH="$PWD/apps/leprechaun/bin:$PATH" leprechaun init
```

Choose numbers separated by spaces or `a` for all five. Inspect the proposed files, including existing rules. Use `b` to change selection, `c` for conflicting instructions, Enter to cancel or `y` to confirm. Resolve reported conflicts manually before retrying. Reruns add methods and preserve local rules in `docs/leprechaun/local.md`. Review any partial changes with `git status -u` and `git diff` before retrying.

Open a fresh AI session in the same checkout. Give it the scope you want migrated, for example “請從 AGENTS.md 開始，依 docs/leprechaun/migration.md 自主遷移 docs/todos/todos.md 的 Contract tests 一節，回報接續索引與 legacy 位置。” Check `docs/leprechaun/continuation.md` and the originals. TaskNotes uses the [existing helper](foundation/tasknotes/README.md). See [acceptance](docs/product/acceptance.md).

## Installation

Open an agent session in the target repository and give it the path to the installation instructions in your Pilotfish checkout. The agent installs all bundled skills and workflows and enables them in `leprechaun.yaml` by default. You choose which packs to install and enable. [Installation instructions](INSTALL.md)

> Read `/path/to/pilotfish/apps/leprechaun/INSTALL.md` and follow it to install Leprechaun in this repository. We want a repeatable process for reproducing and fixing reported bugs.

The installable files live in `src/`. The [install E2E](e2e/install-e2e-test/README.md) exercises the agent-led installation and workflow discovery in a fixture repository.

### Command Line

Use Node.js 22 or later and pnpm 10.14.0 with a local Pilotfish checkout on a system that supports POSIX directory locks. Install the CLI dependencies in the Pilotfish checkout. The native file-locking dependency builds with Python 3, Make, and a C/C++ toolchain.

```sh
pnpm --dir /path/to/pilotfish/apps/leprechaun install --frozen-lockfile
```

Run the CLI from the target repository or pass an explicit target path. The default target is the current directory. Use `--source` with the `apps/leprechaun/src/` directory of another checkout to select a different source.

```sh
node /path/to/pilotfish/apps/leprechaun/leprechaun.js install --target /path/to/project
node /path/to/pilotfish/apps/leprechaun/leprechaun.js install --target /path/to/project --agent codex
node /path/to/pilotfish/apps/leprechaun/leprechaun.js install --target /path/to/project --pack frontend
node /path/to/pilotfish/apps/leprechaun/leprechaun.js update --target /path/to/project
node /path/to/pilotfish/apps/leprechaun/leprechaun.js check --target /path/to/project
```

`install` creates the initial manifest and agent entry point. Pass `--pack` at initial install or to add Packs to an existing installation. Use `--help` to see the available options.

Use `install --agent codex` on a fresh or existing installation to register the Capture Execution Stop hook in `.codex/hooks.json`. The installer preserves other hooks and adds a single Leprechaun entry. The hook uses `jq` from Codex's `PATH` and finds the installed Skill through `leprechaun.yaml`. Review and trust the new hook in Codex's `/hooks` menu before it can run. [Codex hooks](https://learn.chatgpt.com/docs/hooks)

**Updating overwrites local edits to matching resource files.** `update` copies every bundled Workflow, Skill, and Registry entry, including entries unused by any Pack. It also refreshes bundled assets, the Pack guide, and the definitions of already installed Packs available in the source. It uses the existing `framework.path` and enabled resource lists. It writes `leprechaun.yaml` only to add missing fields required by the manifest format.

`check` validates the installed manifest references and enabled Pack dependencies without writing files. Check third-party CLI, MCP, plugin, and skill availability in the agent session that will use them.

### Installed Directory Structure

With the default `framework.path: .leprechaun`, a target repository has the following layout after the requester selects the optional `frontend` pack.

```text
target-repo/
├── AGENTS.md
├── leprechaun.yaml
└── .leprechaun/
    ├── workflows/
    │   ├── bug-fix.md
    │   └── …
    ├── assets/
    │   ├── acceptance.md
    │   ├── bug-fix-plan.md
    │   ├── execution-log.md
    │   └── reproduction.md
    ├── logs/                      # Created when the first Execution Log is saved
    ├── registry/
    │   ├── chrome-devtools.yaml
    │   └── …
    ├── packs/
    │   ├── README.md
    │   └── frontend.yaml
    └── skills/
        ├── capture-execution/
        │   └── SKILL.md
        ├── compose-response/
        │   └── SKILL.md
        └── verify-acceptance/
            └── SKILL.md
```

The base installation copies `workflows/`, `skills/`, `assets/`, `registry/`, and `packs/README.md`. The root `leprechaun.yaml` lists enabled resources under `workflows`, `skills`, and `packs`. A base install with no selected packs uses `packs: []`. If the repository uses `CLAUDE.md` for Claude Code, it can reference the shared instructions with `@AGENTS.md`. [Installation instructions](INSTALL.md)

## Prompt Lifecycle

Once Leprechaun is installed, open an agent session in the target repository and describe the task. The prompt tells the agent what you want done and can point to an issue, a specification, or a behavior to investigate. The agent follows the workflow in the current session using the host agent's file and tool capabilities.

> Investigate the issue reported in `BRIEF.pdf` and propose a fix.

1. **Discover the workflow.** The repository's `AGENTS.md` directs the agent to `leprechaun.yaml`. The agent selects an enabled workflow that fits the request and opens `workflows/<id>.md` under the configured `framework.path`. With Bug Fix enabled, a bug report can start that workflow without naming Leprechaun. [Installation and agent entry point](INSTALL.md#2-install-or-update)
2. **Read the inputs and resolve resources.** The agent reads the issue or other materials named in the prompt, follows the workflow's skill links, and selects relevant packs from those enabled for the repository. It looks up the selected packs' Registry entries and checks tool availability before relying on them. The manifest's `skills` list also makes standalone skills discoverable. [How workflows use packs](src/workflows/README.md#how-workflows-use-packs) · [Agent entry point](INSTALL.md#2-install-or-update)
3. **Execute the current stage.** The agent follows the workflow and repository instructions, then records results and evidence in the workflow's designated location. In Bug Fix, the first turn records the report, attempts reproduction, and shares the investigation and proposed plan. [Bug Fix investigation](src/workflows/bug-fix.md#stage-1--investigate-and-refine-the-plan)
4. **Hand off or resume.** The workflow defines what the agent returns and when it needs a decision from the requester. For Bug Fix, implementation begins after the requester explicitly authorizes the identified plan. To start implementation in a fresh session, point the agent to the tracked plan and authorize that revision. The agent verifies the fix and hands off the results with evidence. [Bug Fix execution](src/workflows/bug-fix.md#stage-2--execute-the-approved-plan)

In the recorded `takehome` trial, a fresh Codex session received `BRIEF.pdf` and a stopping point, discovered the Bug Fix workflow and Verify Acceptance, and attempted the first reproduction step. The API connection failed, so the run reached workflow discovery and a reproduction attempt. [Trial notes](../../docs/todos/bug-fix-workflow/workflow-install.md#新-session-試跑)

## Framework Resources

| Directory | Role |
| --- | --- |
| `src/registry/` | Catalogs third-party tools, their sources, and supported agents. [Registry format](src/registry/README.md) |
| `src/packs/` | Groups registry tools and skills that a repository can choose for a development context. [Pack format](src/packs/README.md) |
| `src/skills/` | Provides reusable methods that a pack or workflow can reference. [Verify Acceptance](src/skills/verify-acceptance/SKILL.md) · [Capture Execution](src/skills/capture-execution/SKILL.md) |
| `src/workflows/` | Defines task stages, pack selection, expected outputs, and handoffs. [Workflow guide](src/workflows/README.md) |
| `src/assets/` | Provides documents that workflows and skills can use to record outputs. [Acceptance template](src/assets/acceptance.md) · [Execution Log template](src/assets/execution-log.md) |

## How Workflows, Packs, Registry Entries, and Skills Fit Together

Workflows and packs bring reusable resources together. A **workflow** organizes the stages of a task, their outputs, and the decisions that need human input. A **pack** groups the tools and skills relevant to a development context, such as web frontend, backend, or mobile app development.

Registry entries and skills provide those resources. A **registry entry** explains where to get a tool, which agents it supports, and how to check its availability. A **skill** gives the agent instructions for carrying out a task, such as recording evidence for each acceptance criterion.

```mermaid
flowchart LR
    Repo["Product repository"] -->|lists available packs| Workflow["Workflow"]
    Workflow -->|selects packs for the task| Pack["Pack"]
    Pack -->|references tools| Registry["Registry entries"]
    Pack -->|references methods| Skill["Skills"]
    Workflow -.->|can reference shared methods directly| Skill
```

After confirming the specification, the agent chooses the relevant packs from the repository's list and looks up their tool and skill IDs. A workflow can also link directly to a skill that applies across development contexts. Feature Development uses Verify Acceptance for this shared method and gets browser-specific tools through the frontend pack.

For example, a full-stack repository may select frontend and backend packs. For a search UI change, the agent can select the frontend pack, look up `chrome-devtools` in the Registry, and use the browser to check the agreed behavior. Verify Acceptance guides the agent in recording the evidence, and the workflow calls for handing off `acceptance.md` with the change summary. A change that also affects the search API contract may use both packs within the same workflow.

## TBD

- Version lock for Leprechaun installations and updates. Defer the lock format and enforcement to a future iteration.
- Claude Code Stop hook installation and verification. Confirm its configuration and behavior in a Claude Code session.
