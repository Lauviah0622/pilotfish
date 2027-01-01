---
name: tasknotes-update
description: Edit selected TaskNotes properties or body, or reopen a completed task.
---

# TaskNotes Update

Follow the [shared TaskNotes guide](../../tasknotes/README.md) from the apps/leprechaun directory.

```sh
uv run workflow/tasknotes/tasks.py update "<path>" --fields '{"status":"in-progress"}'
```

Read first. Pass only requested changes. To reopen, set status to open or the requested active state, clearing completedDate automatically. Route completion and archiving to their dedicated skills. Do not rename files or change IDs. For a body edit use --body-stdin as described in the shared guide.
