---
name: tasknotes-create
description: Create a new TaskNotes Markdown task from a user request.
---

# TaskNotes Create

Follow the [shared TaskNotes guide](../../README.md) from the vault root.

```sh
uv run apps/leprechaun/foundation/tasknotes/tasks.py create "Review integration" --fields '{"priority":"high"}'
```

Use a plain title without .md. Check list --all --query for duplicates before creating. Use the user's wording for the body and resolve project links to vault paths. Omitted status and priority default to the vault settings (open and normal here). The helper assigns UUID, timestamps and task tag. Leave unspecified dates unset. Never overwrite an existing note.
