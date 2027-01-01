---
name: tasknotes-read
description: Inspect one TaskNotes note, its projects, subtasks and dependencies without editing it.
---

# TaskNotes Read

Follow the [shared TaskNotes guide](../../tasknotes/README.md) from the apps/leprechaun directory.

```sh
uv run workflow/tasknotes/tasks.py read "<path>"
```

Read the full note and related paths. Report status, dates, relevant body and links. Children and parents are inferred from projects, blockers and blocked tasks from blockedBy[].uid. Check the raw fields for unresolved references or duplicate basenames before claiming a relationship. Identify archived children separately.
