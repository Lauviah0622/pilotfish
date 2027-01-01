---
name: tasknotes-list
description: Find, filter or summarize TaskNotes tasks in the Obsidian vault.
---

# TaskNotes List

Follow the [shared TaskNotes guide](../../tasknotes/README.md) from the apps/leprechaun directory.

```sh
uv run workflow/tasknotes/tasks.py list --status open --priority high
```

Run without filters for all unarchived tasks, including completed ones. Add `--all` to include archived notes. Combine exact --status, --priority, --due, --scheduled and --project (stored wikilink) with --query for case-insensitive path and content search. For date ranges, filter the returned dates in Taipei local time. Distinguish scheduled dates from deadlines. Show linked titles, status, priority and relevant dates. Report empty results explicitly.
