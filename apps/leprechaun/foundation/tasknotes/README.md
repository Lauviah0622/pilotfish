# TaskNotes

Run from the repository root with uv, Python 3.11+ and PyYAML 6. Use the [operation guides](skills/) for list, read, create, update, complete and archive. The helper reads local TaskNotes settings when available. Defaults are docs/tasknotes, its archive subfolder, standard fields, task tag and UTC. Check the active folder before writing.

Run `uv run apps/leprechaun/foundation/tasknotes/tasks.py list --all` before creating work. Read the exact task by ID or path. Preserve the body and existing fields when updating. Arrays replace existing values. For opening dependencies, pass `blockedBy` as an array of objects with one `uid` each. Use IDs of existing active notes, read back both directions and keep acceptance-only conditions in the body. Use projects with vault-relative wiki links for parents. Read back the task and parent after changes. Complete only with verified evidence. Use `python3 apps/leprechaun/foundation/tasknotes/test_tasks.py -v` for isolated tests.
