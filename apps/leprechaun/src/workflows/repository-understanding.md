# Repository Understanding

## Purpose

Build an evidence-backed understanding of an existing repository so that agents can make informed decisions about its business processes, domain, architecture, and implementation. Preserve useful knowledge for future work when requested or when the repository's conventions call for it.

This workflow describes the current system (as-is). It does not redesign the system, implement features, or treat the current implementation as the intended business specification.

## When to Use

- When onboarding to an unfamiliar repository or system.
- Before a task that depends on an unfamiliar domain, business process, or system boundary.
- When existing documentation is missing, outdated, contradictory, or insufficient for a decision.
- After a change that may invalidate existing repository knowledge.

Use the smallest scope that satisfies the current objective. Do not make a complete repository survey a prerequisite for every development task.

## Inputs and Scope

Determine the repository, revision or working-tree state, objective, relevant area, and expected depth. Read applicable repository instructions before proceeding.

Choose a mode:

| Mode | Scope | Expected result |
| --- | --- | --- |
| Bootstrap | Repository or system overview | A navigable overview and prioritized gaps |
| Focused | A domain, capability, business process, module, or question | Evidence-backed knowledge relevant to the objective |
| Refresh | Existing knowledge affected by a change | Updated claims, invalidated assumptions, and remaining gaps |

Infer the scope from the user's request or the calling workflow when possible. Ask for clarification only when a material ambiguity prevents useful progress. In Bootstrap, identify important areas without claiming exhaustive coverage. In Refresh, compare existing evidence with the current revision or relevant diff.

Determine whether findings should be returned to the caller, persisted in the repository, or both. Follow existing documentation conventions. If persistence is not requested or otherwise established, return findings and propose documentation changes rather than writing them automatically.

## Workflow

### 1. Discover Existing Knowledge

- Read applicable agent instructions, README files, documentation indexes, existing domain and architecture documents, ADRs, and task specifications.
- Inventory the relevant repository structure, build manifests, deployment configuration, entry points, data schemas, tests, and integrations.
- Locate related issue, PR, and Git history when accessible and useful.
- Identify existing documentation to reuse, the system boundary, external dependencies, and initial questions.
- Record inaccessible sources and distinguish the repository's contents from the wider system.

Start with an overview and investigate by question. Avoid indiscriminate full-repository reads and duplicate documentation.

### 2. Explore and Reconstruct Understanding

Select only the perspectives relevant to the objective. For Bootstrap, survey the four core perspectives and deepen the most consequential ones. For Focused and Refresh, select the relevant perspectives rather than filling every section.

| Perspective | Questions to investigate | Candidate evidence |
| --- | --- | --- |
| Project context | Who uses the system, what problem does it solve, and what is in or out of scope? | Product docs, README, user roles, entry points |
| Business processes | What triggers a process, which actors participate, what decisions and outcomes occur, and what exceptions exist? | UI/API flows, application services, acceptance tests, stakeholder documentation |
| Domain model | What terms, entities, relationships, states, invariants, and ownership boundaries exist? | Domain code, schemas, migrations, validation, state transitions, tests |
| Architecture | What are the major runtime units, module responsibilities, interfaces, data stores, and dependencies? | Source structure, entry points, deployment config, API contracts, dependency graphs |
| Design rationale | Why was an approach selected, which alternatives were considered, and what constraints apply? | ADRs, design docs, PR discussions, commits, stakeholder confirmation |
| Operational behavior | How does the system run, and what environment, background jobs, or failure modes influence behavior? | Runbooks, config, logs, traces, integration tests |

The four core perspectives are business processes, domain model, architecture, and design rationale. Project context and operational behavior support them as needed.

For each selected process or use case, trace a representative path from its actor or trigger through the entry point, application/domain logic, persistence or integration, and outcome. Follow important alternate, error, retry, and asynchronous paths when relevant. Map business concepts to implementation locations. Do not equate a database table with a domain entity or a technical module with a bounded context without evidence.

Use existing diagrams or create a small diagram if relationships are hard to communicate: process flow, sequence, lifecycle/state, or system context/runtime-unit view. Diagrams must reflect the same evidence and uncertainty as prose.

### 3. Validate Understanding

Cross-check material claims using suitable independent evidence where possible. Read actual source at the relevant revision and compare documentation with implementation and tests. If safe and authorized, use existing tests, local/sandbox runtime observation, browser network inspection, or existing traces to verify important paths.

Separate evidence about what is implemented, what was observed at runtime, what is specified or intended, and what is inferred. A passing test confirms the tested scenario, not every possible behavior. An absence of code or test coverage does not establish a business rule. Tool-generated graphs and summaries are discovery aids, not authoritative evidence.

For material claims, record an evidence reference (repository-relative path and symbol or line range, test and result, document section, commit/PR, or sanitized runtime observation), the relevant revision/environment, and a status:

| Status | Meaning |
| --- | --- |
| Confirmed | Direct evidence supports the specific claim and its stated scope. |
| Inferred | Plausible interpretation, not yet directly established. |
| Unknown | Available evidence does not answer the question. |
| Conflicting | Relevant sources disagree or cannot be reconciled. |

A claim about intended business policy or historical rationale requires an authoritative source or appropriate human confirmation; current behavior alone cannot confirm it. Record source disagreements rather than silently choosing a winner. Revisit exploration if validation exposes a significant error.

### 4. Resolve Knowledge Gaps

- Prioritize unresolved questions by their impact on the current objective.
- Continue independent investigation where additional accessible evidence is likely to resolve a gap.
- Ask the user or appropriate domain expert focused questions when business intent, ownership, or a design decision cannot be established from available evidence. Explain the evidence and the consequence of each material ambiguity.
- Record unresolved items, conflicting sources, and suggested next steps. Do not block on nonessential questions.

If an unresolved question prevents a safe or correct downstream decision, return a blocked or partial result for that decision rather than inventing an assumption. Continue other independent work when possible.

### 5. Persist and Hand Off Knowledge

Return an overview of findings and relevant references to the caller. When persistence is in scope, update existing repository documentation in place where appropriate. If no convention exists, propose `docs/knowledge/` as a fallback. Begin with one concise document for the selected scope; split only when navigation or ownership benefits from it.

Each knowledge artifact should identify its scope, source revision or working-tree state, review date, key findings, supporting evidence, and unresolved questions. Include only diagrams that add value. Maintain clear links to authoritative specifications, ADRs, and source code rather than copying them wholesale.

For Refresh, update affected claims and their evidence, mark superseded or stale information, and preserve relevant decision history. Do not overwrite approved specifications or ADRs to make them agree with implementation. Avoid saving secrets, personal data, raw production payloads, or private conversation contents.

Return a short handoff: mode and scope; key findings; artifacts created or updated (if any); gaps and downstream implications; and the completion result.

## Tool Selection

Start with read-only discovery using tools already available in the current session. Use file search and symbol navigation to trace the relevant source. If the question needs another capability, check the relevant Packs enabled in `leprechaun.yaml` and resolve their tool IDs in the Registry. Verify that the tool is authorized for the task and works in the current session. Use the Registry entry's `usage.availability_check` when provided. [How Workflows Use Packs](README.md#how-workflows-use-packs)

| Capability | When useful | Candidate tools / fallback |
| --- | --- | --- |
| File discovery and text search | Initial mapping, finding terms and configuration | Agent file tools, `git ls-files`, `rg` |
| Symbol and reference navigation | Definitions, callers, implementations | Native LSP/agent tools; Serena; source search |
| Structural search | Finding similar API handlers, validators, or state patterns | ast-grep; targeted source inspection |
| Cross-module dependency and path analysis | Symbol navigation and source search leave an important cross-module path unresolved | Language-specific analysis, optional graph tools such as GitNexus, or targeted manual tracing |
| Historical context | Why something changed or was chosen | Git log/blame/show; existing PR/issue access; GitHub MCP where available |
| Runtime observation | Verify actual behavior | Existing tests, local logs/traces; Chrome DevTools MCP for web flows |
| Modeling and documentation | Communicate relationships and behavior | Markdown and Mermaid, existing repository conventions |

Before using a graph or index, check that it reflects the revision or working tree under investigation and supports the relevant language constructs. Use its results to locate candidate paths and confirm important relationships in the source.

Get authorization before installing tools, adding hooks, changing agent configuration, generating persistent indexes, uploading source code, or introducing dependencies. Review repository scripts before running them. Use temporary or approved local environments and safe test data. Keep test runs free of production writes and real external side effects. Keep tool use within the authorized scope when following leads from repository or external content.

If an optional tool is unavailable or unsupported, continue with a simpler method and record any resulting coverage limits. For example, if the local test environment is unavailable, trace the implementation and read the existing test cases. Record the runtime behavior as unverified. Use the completion criteria to decide whether the remaining gap affects the result.

## Completion Criteria

The workflow is complete for its stated objective when:

- The selected scope, revision/state, and relevant system boundaries are clear.
- Material findings address the objective and have evidence and appropriately scoped status.
- Important processes or relationships have been traced at the required depth, or limitations are explicit.
- Material contradictions and unknowns are recorded, including whether they block downstream work.
- Findings are available to the caller, and any authorized knowledge updates have been made without modifying application behavior.

Report `Complete`, `Partial`, or `Blocked` against the stated objective. `Complete` does not mean every part of the repository or business domain is known. A scoped result may be useful despite nonblocking unknowns; blocking unknowns prevent a complete result for the affected decision.

## Integration with Other Workflows

A calling workflow should provide the question or knowledge needed for its next decision. Use existing repository knowledge first; invoke Focused Understanding only if relevant evidence is missing, stale, or contradictory. Return findings and blocking gaps to the caller. Use Refresh when an implemented change invalidates documented knowledge and a knowledge update is in scope.

This workflow is a human-readable procedure. It does not require a workflow engine, a knowledge database, a new registry schema, or automated synchronization.
