# Leprechaun

Leprechaun gives you a workflow for taking a feature from specification to acceptance with the agent you already use. Agree on acceptance criteria with the agent, let it implement the feature and run the available checks, then decide whether to accept the work based on the evidence.

## Installation

Open an agent session in the target repository and give it the path to the installation instructions in your Pilotfish checkout. The agent configures `leprechaun.yaml` based on the project and the tasks you describe. It asks before installing any recommended packs or skills you have yet to approve. [Installation instructions](INSTALL.md)

> Read `/path/to/pilotfish/apps/leprechaun/INSTALL.md` and follow it to install Leprechaun in this repository. We want a repeatable process for reproducing and fixing reported bugs.

The installable files live in `src/`. The [install E2E](e2e/install-e2e-test/README.md) exercises the agent-led installation and workflow discovery in a fixture repository.

## Framework Resources

| Directory | Role |
| --- | --- |
| `src/registry/` | Catalogs third-party tools, their sources, and supported agents. [Registry format](src/registry/README.md) |
| `src/packs/` | Groups registry tools and skills that a repository can choose for a development context. [Pack format](src/packs/README.md) |
| `src/skills/` | Provides reusable methods that a pack or workflow can reference. [Verify Acceptance](src/skills/verify-acceptance/SKILL.md) |
| `src/workflows/` | Defines task stages, pack selection, expected outputs, and handoffs. [Workflow guide](src/workflows/README.md) |
| `src/templates/` | Provides documents that workflows can use to record outputs. [Acceptance template](src/templates/acceptance.md) |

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

