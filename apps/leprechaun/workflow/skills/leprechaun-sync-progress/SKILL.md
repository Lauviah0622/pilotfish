---
name: leprechaun-sync-progress
description: Sync Leprechaun TaskNotes progress, status and parent summaries when the user asks to save progress or commit work. Skip discussion, review and commit grouping proposals.
---

# Sync Leprechaun progress

Run once for the requested checkpoint, before splitting commits. A standalone
sync leaves changes unstaged. Respect explicit file limits and opt-outs.

## Identify the work

Follow [docs guidance](../../../AGENTS.md) and the
[TaskNotes guide](../../tasknotes/README.md). Compare the conversation's
confirmed decisions, actual changes in scope and observed verification results.
Include discussion-only progress when a decision or next step has changed.

Apply [leprechaun-journal](../leprechaun-journal/SKILL.md) to the discussion at this
checkpoint, even if no task matches. Include any changed journal path in
the handoff. Skip already recorded progress and respect file limits.

Use `tasknotes-list` and `tasknotes-read` to match work by explicit task,
linked deliverable and stage. Follow `projects` to parents and inspect relevant
siblings. A modified note alone does not establish relevance. If no task
matches, report that and continue the requested commit. If multiple matches
are ambiguous, leave them untouched and flag the uncertainty.

For [discussion follow-up](../../../docs/README.md#討論與待決問題), check the
source question and its links. Only schedule a decision when a later review
or milestone is agreed. Reuse a matching task or create one with `task` and
`TBD`. Preserve existing tags. Link each question and state when to revisit it.
Check completion against the task's work, even if a question remains open.

## Update the handoff

- Use `tasknotes-update` to refresh the current summary in the note's language
  and structure. Capture outcomes, verification actually performed, blockers,
  unresolved questions and the next concrete action where relevant. Link to
  Feature and Milestone decisions. Preserve comments and prior evidence.
  Skip unchanged notes, including timestamps.
- Move open work to `in-progress` when work begins. Use `tasknotes-complete`
  only when evidence satisfies the task's own completion criteria. For example,
  a committed implementation does not prove acceptance. If uncertain, keep the
  status and explain what remains.
- Reassess each affected parent after its children. Refresh the overall
  milestone, remaining scope and next step when changed. Check the parent's
  own criteria and all required children before completion.
- Obtain agreement before adding scope, changing priorities, cancelling or
  reopening work. For agreed new tasks, check duplicates before using
  `tasknotes-create` and link the parent.

Read back edited notes and check statuses, links and parent/child relationships
against the diff. Preserve unrelated changes even within a shared note. Return
the relevant paths or hunks to the caller and report updates and unresolved
items. Leave staging and committing to the caller.
