---
name: capture-execution
description: Record noteworthy experience from an agent task, Skill, or Workflow in a short Execution Log. Use at the end of a run, from a Codex Stop hook, or when the user asks to capture a specific event.
---

# Capture Execution

1. Use the current task context and available evidence. Record the task, actual outcome, and Skills, Workflows, or Registry entries used. Include the Leprechaun revision when known. If the source has uncommitted changes, identify it as a working-tree snapshot and give the base revision when available. Use `Unknown` for details you cannot establish.
2. Capture events that could inform a future run. Look for user intervention, deviations from the planned workflow, friction or rework, and practices that demonstrably worked. When invoked automatically, skip routine turns, duplicate observations, and turns with too little evidence. An explicit request can identify an event worth recording.
3. State what was observed and why it mattered. Keep tentative explanations and possible changes in **Improvement Opportunities**. Link to the session, specification, acceptance report, or other evidence when available. Use concise summaries and omit secrets and unnecessary project or customer details.
4. Fill out the [Execution Log template](../../assets/execution-log.md) and write the Markdown file under `.leprechaun/logs/` at the root of the repository where the work ran. Create the directory when first needed. For hook invocations with a turn ID, use `<turn-id>.md` and skip writing if that turn is already captured. Otherwise use `YYYY-MM-DD-<short-task-name>.md` with a numeric suffix if needed. Leave earlier records intact.

Finish with the saved path when you write a log. Leave root-cause analysis, improvement decisions, and changes to Skills or Workflows to a separate task.
