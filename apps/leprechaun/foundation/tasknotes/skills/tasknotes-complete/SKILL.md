---
name: tasknotes-complete
description: Mark a non-recurring TaskNotes task done when completion is requested.
---

# TaskNotes Complete

Follow the [shared TaskNotes guide](../../README.md) from the vault root.

```sh
uv run apps/leprechaun/foundation/tasknotes/tasks.py complete "<path>"
```

Read first and confirm the target. Completion sets done, today's configured completedDate and dateModified. Already completed tasks remain unchanged. Leave archiving separate. For recurring tasks report that occurrence handling requires the plugin. Never infer completion from implementation progress alone.
