# Registry

The registry is Leprechaun's catalog of third-party tools. It tells people and agents what a tool does, where to get it, which agents can use it, and when to use it. Packs reference registry entries by ID so tool setup details live in one place.

## YAML Format

Use one YAML file per tool and name it `<id>.yaml`. The example below follows the [Chrome DevTools entry](chrome-devtools.yaml).

```yaml
id: chrome-devtools
type: mcp
description: Lets agents automate Chrome and inspect pages, console messages, and network requests.

source:
  repository: https://github.com/ChromeDevTools/chrome-devtools-mcp
  package: chrome-devtools-mcp

agents:
  - codex
  - claude-code

docs:
  - https://developer.chrome.com/docs/devtools/agents/get-started

usage:
  recommended_for:
    - verification
    - browser-debugging
  availability_check: Open the task URL and confirm the expected content in a page snapshot.
```

- `id` identifies the tool and matches the filename without `.yaml`.
- `type` names the kind of tool, such as `mcp`, `plugin`, or `skill`.
- `description` summarizes what the tool does in one sentence.
- `source` describes where to get the tool. Include the details that apply to the source, such as a repository URL and a package name.
- `agents` lists the agent IDs that can use this entry.
- `docs` is a list of URLs for setup or usage documentation. Use a list even when there is only one URL.
- `usage.recommended_for` lists tasks where the tool is useful. `usage.availability_check` describes a concrete way to confirm it works in the current environment.
