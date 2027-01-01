---
name: tasknotes-archive
description: Archive a TaskNotes task and maintain supported Markdown links when moving it.
---

# TaskNotes Archive

Follow the [shared TaskNotes guide](../../tasknotes/README.md) from the apps/leprechaun directory.

```sh
uv run workflow/tasknotes/tasks.py archive "<path>"
```

Read first. Archive preserves status, adds the configured archive tag and moves the note if configured. A destination collision must stop the operation. Check references before moving. Automatic rewriting covers full vault-path wikilinks and simple relative inline Markdown links in visible Markdown files outside build, node_modules and _mdbase. Bare unique wikilinks remain valid. Check for ambiguous short links, complex relative paths, reference definitions and Canvas references. Resolve unsupported references explicitly or stop before moving if the intended target is unclear. Verify updatedLinks and the moved note, including outbound links. Never delete a conflicting file.
