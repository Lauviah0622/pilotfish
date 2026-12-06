# 跨 repo 安裝 Bug Fix workflow

對應 [setup-takehome-workflow](setup-takehome-workflow.md#待辦) 的第 4 個子任務。

## takehome 安裝紀錄

- 依 [INSTALL.md](../../../apps/leprechaun/INSTALL.md) 將本機 Pilotfish 的 `apps/leprechaun/` 複製到 `/Users/lavi/Code/playground/takehome/.leprechaun/`。
- 來源是 `7759d6ad581e9779fbdf3ee78be95d8b788452d8` 的工作樹，包含尚未提交的 `INSTALL.md`、`packs/backend_python.yaml` 及 `workflows/bug-fix.md`。
- repo 根目錄的 `leprechaun.yaml` 啟用 `bug-fix`，`packs` 為空清單。既有 `AGENTS.md` 加入 Leprechaun 入口並保留原有規則。
- 核對 12 個安裝檔案與來源內容相同，Markdown 的相對連結可解析。
- 啟動時從 `takehome` 開新 Codex session，請 Agent 處理 `BRIEF.pdf` 裡回報的問題。

## 新 session 試跑

- Codex session `01a23fed-92a0-7541-a8f2-9a3381d30a4d` 在 `takehome` revision `1c93d68` 以唯讀模式執行。提示只給 `BRIEF.pdf` 和停止點，Agent 自行從 repo 指引找到 `leprechaun.yaml`、`bug-fix` 和 Verify Acceptance。
- Agent 用 macOS PDFKit 讀取 `BRIEF.pdf`，辨識既有交付要求，並定位 `api/main.py` 的 `/estimate` 和 `/report`、`batch/run.py` 及 `tests/` 的 pytest 入口。
- 第一個重現檢查以 `data/sample_subject.json` 呼叫 `POST http://localhost:8000/estimate`。`curl` 回傳退出碼 `7` 和 `HTTP 000`，無法連到 API。本輪止於此檢查，估價和報表待後續重現。
- 原始紀錄保存在本機 Codex sessions，尚未匯入作業的 `ai-log/`。
