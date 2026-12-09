# Scarab

Scarab polls GitHub Issues, asks Codex to investigate one eligible Issue per attempt, and posts the recommendations back to GitHub.

## Run locally

Use Node.js 22 or later, an authenticated GitHub CLI account that can edit labels and comment, and an authenticated Codex CLI with App Server support. Create the `agent:approved`, `agent:running`, and `agent:replied` labels on the target repository before running the worker.

The target repository defaults to `Lauviah0622/pilotfish`, with this checkout as Codex's working directory. For another repository, update `repository` and `checkout` in [src/index.js](src/index.js). The investigation prompt is defined there too.

```sh
cd apps/scarab
npm start
```

Starting the worker immediately queues an attempt. It queues another every 30 seconds. At any time, you can queue one through the loopback endpoint, which returns HTTP 202 with `{"accepted":true}`.

```sh
curl -X POST http://127.0.0.1:3737/poll
```

The queue processes one attempt at a time. Scarab selects the oldest open Issue with `agent:approved` and neither status label. It adds `agent:running`, runs the investigation in a read-only Codex session named for the Issue, posts the result, then switches the label to `agent:replied`. If any step fails, Scarab logs the failure and moves on to the next queued attempt.

## Verification

`npm test` exercises the local HTTP endpoint and queue using test doubles for GitHub and Codex. See [acceptance.md](acceptance.md#實作驗證紀錄) for the evidence from a real Codex run and the GitHub checks still pending.

