---
name: tasknotes-create
description: Create a new TaskNotes Markdown task from a user request.
---

# TaskNotes Create

Follow the [shared TaskNotes guide](../../tasknotes/README.md) from the apps/leprechaun directory.

```sh
uv run workflow/tasknotes/tasks.py create "整理交接回饋" --fields '{"priority":"high"}'
```

Use a plain title without .md. Check list --all --query for duplicates before creating. Use the user's wording for the body and resolve project links to vault paths. Omitted status and priority default to the vault settings (open and normal here). The helper assigns UUID, timestamps and task tag. Leave unspecified dates unset. Never overwrite an existing note.
