# Leprechaun

Leprechaun gives you a workflow for taking a feature from specification to acceptance with the agent you already use. Agree on acceptance criteria with the agent, let it implement the feature and run the available checks, then decide whether to accept the work based on the evidence.

| Directory | Role |
| --- | --- |
| `registry/` | Catalogs third-party tools, their sources, and supported agents. [Registry format](registry/README.md) |
| `packs/` | Groups registry tools and skills that a repository can choose for a development context. [Pack format](packs/README.md) |
| `skills/` | Provides reusable methods that a pack or workflow can reference. [Verify Acceptance](skills/verify-acceptance/SKILL.md) |
| `workflows/` | Defines task stages, pack selection, expected outputs, and handoffs. [Workflow guide](workflows/README.md) |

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

