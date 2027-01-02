# Resumable work record (on demand, not a mandatory form)

Reuse existing issues, design docs, tasks, plans, or work directories. When cross-session persistence is needed and no convention exists, a task Markdown file such as `.collaboration/work/<task-id>.md` in an authorized documentation area may suffice; confirm write scope. Do not copy entire conversations, secrets, or unrelated personal data. Do not commit/push records by default. Contract, Plan, Decision, and Review can share a file; reference existing files or tool artifacts as evidence. If work is confined to chat, provide a copyable handoff and state that cross-session retrieval is not guaranteed.

## Work Contract — approval summary for major work

- Objective / Intent: desired outcome and why.
- References: confirmed designs/specifications/versions/paths; use commit or version when available.
- Scope / Non-goals: what may and may not be done.
- Design: important concepts, rationale, invariants; distinguish current design, preferences, and delegated decisions.
- Acceptance: observable behavior, architecture, experience, scope, and human acceptance as applicable.
- Authority: decision ownership, exception escalation, resource and external-delivery limits, required approval status.
- Plan summary: key steps, dependencies, risks, and verification strategy. The agent owns the detailed plan.

Approval must be traceable to the user's actual explicit authorization. Never mark approved yourself. A short paragraph suffices for small tasks.

## Implementation Plan / progress

Retain resumable order, completed/next/blocked work, verification, and references as needed. Update material changes to scope or authorization; do not record every tool call. When resuming, reconstruct actual work state, approved scope, and open decisions before rerunning anything already established.

## Decision Log — consequential decisions only

Time or sequence | Original design/problem | Decision and alternatives | Rationale | Intent/scope/risk impact | Evidence references | Authorization status

## Review Package — start at the human's abstraction level

1. Outcome and current status (awaiting acceptance, blocked, delivered within authority, etc.).
2. Architecture Diff when consequential: original concepts and boundaries → actual structure → differences and semantic impact → sources; explain equivalent evolution too. A file list is not an architecture diff.
3. Decision Log summary: trade-offs, learning, or open decisions worth the user's attention.
4. Acceptance mapping: pass/fail/not run/blocked for each important criterion, retrievable evidence, remaining risks.
5. Human acceptance: how to launch/open the artifact, prerequisites, data, specific actions, and expectations. State gaps if no usable environment exists.
6. Retrieval: references to full plan, logs, diff, test/runtime results, design versions. Link only real accessible material; disclose ephemeral or unsaved tool output.

Exception request: what was discovered, why it cannot be resolved within authority, evidence, options/costs/impact, recommendation, work that can continue, and the smallest question the user must answer.
