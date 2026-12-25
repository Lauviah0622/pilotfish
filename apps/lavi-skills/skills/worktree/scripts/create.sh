#!/usr/bin/env bash
set -euo pipefail

slug=${1:-}
base=${2-main}
if [[ ! $slug =~ ^[a-z0-9]+(-[a-z0-9]+)*$ ]]; then
  echo "Expected a lowercase kebab-case task slug" >&2
  exit 2
fi

root=$(git rev-parse --show-toplevel)
if [[ $base == --current ]]; then
  if ! base=$(git symbolic-ref --quiet --short HEAD); then
    echo "Detached HEAD: specify a base branch" >&2
    exit 1
  fi
fi

git check-ref-format "refs/heads/$base"
if ! git show-ref --verify --quiet "refs/heads/$base"; then
  echo "Local branch not found: $base" >&2
  exit 1
fi

name=$slug
number=1
while :; do
  branch="codex/$name"
  path="${root}-$name"
  if [[ ! -e $path && ! -L $path ]] && ! git show-ref --verify --quiet "refs/heads/$branch"; then
    break
  fi
  number=$((number + 1))
  name="$slug-$number"
done

git worktree add -b "$branch" "$path" "refs/heads/$base"
printf 'Worktree: %s\nBranch: %s\nBase: %s\n' "$path" "$branch" "$base"
