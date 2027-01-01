---
name: leprechaun-journal
description: Record or resume Leprechaun project discussions in the daily Project Journal. Use on request, at progress sync or when a discussion reaches a meaningful pause. App features such as Create Journal alone do not trigger this skill.
---

# Leprechaun Project Journal

Follow the [handbook](../../../docs/README.md#project-journal). Respect the
requested scope. For lookups, read-only discussions, plan mode or excluded
paths, keep the interaction read-only. A request to resume starts with a
lookup. Record only after new discussion progress.

## Find the thread

Search `docs/journal/` for topic terms, aliases and related vault paths.
Read recent matches and follow earlier heading links as needed. Check current
Feature, Milestone or TaskNotes sources before treating an old proposal as settled.
When resuming, link the latest relevant section and summarize the last
decision, remaining question and next useful comparison.

## Capture a change

Record an explicit request or a new decision, changed rationale, substantive
alternative, open question or next step worth carrying into another session.
Skip routine activity, repeated summaries and commit mechanics. Compare with
recent entries by meaning, including earlier writes from this checkpoint.

Use the Taipei date (`TZ=Asia/Taipei date +%Y%m%d`) unless the user specifies
a discussion date. Create `docs/journal/YYYYMMDD.md` once with this shape:

```markdown
---
date: 2026-12-25
tags:
  - journal
---

## 討論進度怎麼記錄

- 原先考慮每次進展各寫一篇，方便引用。
- 決定一天一篇，用標題連結指向當天的特定話題。
```

- Write concise Traditional Chinese. Distinguish proposals, agreements and
  unresolved questions. Include reasons or a next step when known.
- Reuse the day's matching H2. Append new bullets before the next H2.
  Preserve prior reasoning, comments and stable titles. Give distinct topics
  unique headings. No feature assignment or task metadata is required.
- For a continuation on another day, link the most recent relevant section
  with `[[docs/journal/20261225#討論進度怎麼記錄|上次討論]]`. Link relevant
  source notes using app-relative paths without extensions. Use backlinks for
  reverse discovery. Add a direct heading link in another document only when
  useful and within scope. Never invent a target or silently decide a proposal.

## Follow up

Use the [discussion rules](../../../docs/README.md#討論與待決問題). A sketch,
suggestion or unanswered question alone does not establish a decision or a
commitment to revisit it. When intent is unclear, record the context only.

For agreed follow-up, locate the original question and link its heading or
block. If the discussion exists only on a canvas or in chat, use the Journal
as the source. Keep one live tag per question. On agreement, link the decision
and reason in the relevant Feature or Milestone and clear the tag. Respect the requested edit scope.

## Verify

Re-read immediately before editing. Use exclusive creation for a new file
or a context-checked patch for an existing section. On concurrent changes,
re-read and merge only missing progress. Check the diff, headings and link
targets, preserving other sessions' edits. Return the note and topic to the
caller. Leave task updates, staging and commits to their respective workflows.
