---
name: worktree
description: Create a fresh Git worktree from local main, the current branch ($worktree local), or a requested branch, then carry out the user's task there. Use for explicit $worktree requests or requests to open a new worktree for a task, including 「從 main 開一個 worktree 處理」.
metadata:
  author: lavi
---

# Worktree

1. Treat the input as the task. If it starts with the standalone word `local`, use the current checkout branch and take the rest as the task. If it starts with `from <branch>`, use that local branch and take the rest as the task. Honor explicit base branches in natural language too. Default to local `main`. Ask for the task if missing.
2. Choose a short English lowercase kebab-case slug describing the task. From the current repository run `bash "<skill directory>/scripts/create.sh" "<slug>" "<base>"`, resolving the script relative to this SKILL.md. For `$worktree local`, pass `--current` as the base. If HEAD is detached, ask for a base branch. Pass arguments literally, never evaluate task text as shell code. On failure report the cause and stop before editing. For a missing base, ask which local branch to use.
3. Use the returned absolute path as the working directory for every project command and edit. Read the new checkout's AGENTS.md and applicable project instructions. Follow the user's scope, including research-only or planning requests. If asked only to create a worktree, report its location and branch.
4. For implementation, resolve routine choices independently, verify the changes and commit completed work in logical groups using the project's commit process. Explicit user instructions and project requirements take precedence. Review the diff and stage only task changes. If verification is blocked, report the limitation and any outstanding changes.
5. Report the path, base, branch, commit hashes, verification and remaining work for branch comparison. Leave the worktree available. Push, merge or remove it only on explicit request.
