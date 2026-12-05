# Workflows

A workflow describes how an agent takes a task from its starting point to a result someone can review. It defines the inputs, the order of the work, what each stage produces, and which decisions need human input. For example, Feature Development starts with a requirements note and ends with a change summary and an acceptance report. [Feature Development](feature-development.md)

Bug Fix starts with a reported symptom and keeps the investigation and proposed plan in the project's task tracker or a dedicated folder. The agent ends the turn after proposing the plan and resumes with implementation when the requester authorizes that plan. [Bug Fix](bug-fix.md)

Use [Architecture Discussion](architecture-discussion.md) to investigate how a repository is organized or discuss how its design could evolve in a read-only session.

## How Workflows Use Packs

Packs group tools and skills for a development context. The product repository can list the packs it uses, and a task can name the packs it needs. In Feature Development, the agent confirms the specification first so it can select packs based on the parts of the system affected and the acceptance criteria.

1. Choose the relevant packs from the repository's list or those named in the task.
2. Read the selected packs and look up the relevant registry entries and skills by ID. Check that the tools support the current agent and are available in its environment. [Pack format](../packs/README.md)
3. Use those resources during implementation and verification. If the task needs no pack, use the repository's existing tools and instructions.

A workflow can link directly to a skill that applies across development contexts. Feature Development uses Verify Acceptance to guide how evidence is recorded. A pack supplies tools specific to the task, such as a browser tool for checking a search UI change. The same workflow can also handle a change to the underlying search API by using the relevant backend pack if the repository has selected one. [Verify Acceptance](../skills/verify-acceptance/SKILL.md) · [Frontend Pack](../packs/frontend.yaml)
