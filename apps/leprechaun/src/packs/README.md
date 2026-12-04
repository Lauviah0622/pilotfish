# Packs

A pack groups registry tools and skills for a development context. A product repository can select the packs it uses, and a workflow can choose the relevant ones for each task. For example, a search UI change can use the frontend pack for browser checks. [Frontend Pack](frontend.yaml) · [Workflows](../workflows/README.md)

## YAML Format

Use one YAML file per pack and name it `<id>.yaml`.

```yaml
id: frontend
description: Supports web frontend development and browser-based verification.

dependencies:
  registry:
    - id: chrome-devtools
      usage: Reproduce UI interactions, inspect browser errors, and capture screenshots, DOM snapshots, or console logs when they help verify acceptance criteria.

  skills:
    - verify-acceptance
```

- `id` identifies the pack and matches the filename without `.yaml`.
- `description` summarizes when the pack is useful.
- `dependencies.registry` lists tools by registry ID. Look up each tool in `registry/<id>.yaml` for its source and supported agents. The `usage` field describes how to use that tool within this pack.
- `dependencies.skills` lists skill IDs. Read each skill at `skills/<id>/SKILL.md`.
