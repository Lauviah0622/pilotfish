# Leprechaun

Leprechaun gives you a workflow for taking a feature from specification to acceptance with the agent you already use. Agree on acceptance criteria with the agent, let it implement the feature and run the available checks, then decide whether to accept the work based on the evidence.

## Installation

Open an agent session in the target repository and give it the path to the installation instructions in your Pilotfish checkout. The agent configures `leprechaun.yaml` based on the project and the tasks you describe. It asks before installing any recommended packs or skills you have yet to approve. [Installation instructions](INSTALL.md)

> Read `/path/to/pilotfish/apps/leprechaun/INSTALL.md` and follow it to install Leprechaun in this repository. We want a repeatable process for reproducing and fixing reported bugs.

The installable files live in `src/`. The [install E2E](e2e/install-e2e-test/README.md) exercises the agent-led installation and workflow discovery in a fixture repository.

### Installed Directory Structure

With the default `framework.path: .leprechaun`, a target repository has the following layout. This example shows the optional `frontend` pack and `verify-acceptance` skill after both have been approved and installed.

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
        └── verify-acceptance/
            └── SKILL.md
```

The base installation copies `workflows/`, `assets/`, `registry/`, and `packs/README.md`. The root `leprechaun.yaml` lists the enabled workflows and packs. Pack YAML files and skill directories are added when approved, so a base install can have `packs: []` and no `skills/` directory. If the repository uses `CLAUDE.md` for Claude Code, it can reference the shared instructions with `@AGENTS.md`. [Installation instructions](INSTALL.md)

## Prompt Lifecycle

Once Leprechaun is installed, open an agent session in the target repository and describe the task. The prompt tells the agent what you want done and can point to an issue, a specification, or a behavior to investigate. The agent follows the workflow in the current session using the host agent's file and tool capabilities.

> Investigate the issue reported in `BRIEF.pdf` and propose a fix.

1. **Discover the workflow.** The repository's `AGENTS.md` directs the agent to `leprechaun.yaml`. The agent selects an enabled workflow that fits the request and opens `workflows/<id>.md` under the configured `framework.path`. With Bug Fix enabled, a bug report can start that workflow without naming Leprechaun. [Installation and agent entry point](INSTALL.md#3-add-an-agent-entry-point)
2. **Read the inputs and resolve resources.** The agent reads the issue or other materials named in the prompt, follows the workflow's skill links, and selects relevant packs from those enabled for the repository. It looks up the selected packs' Registry entries and checks tool availability before relying on them. A standalone skill can be discovered through the repository's skill mechanism or an explicit link in `AGENTS.md`. [How workflows use packs](src/workflows/README.md#how-workflows-use-packs) · [Standalone skill setup](INSTALL.md#5-install-pack-dependencies-and-enable-packs)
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

