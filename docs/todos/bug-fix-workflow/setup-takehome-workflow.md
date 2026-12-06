# 搭建 takehome repo 的 Bug Fix workflow

這個子任務要讓 `/Users/lavi/Code/playground/takehome` 能安裝並啟動 [Bug Fix workflow](../../../apps/leprechaun/src/workflows/bug-fix.md)，從新 session 開始重現票上的症狀。完整修票與交付依 [主任務驗收](todos.md) 進行。

## 待辦

- [x] 建立通用的 `bug-fix.md`。
- [x] 盤點目標 repo 的資源。用 Python 與 pytest 跑回歸檢查，透過 Docker Compose 和 HTTP 請求重現 API 與報表，用既有的 `batch/run.py` 重現批次。確認工具在目標環境可用。
- [x] 將需要共用的工具或 Skills 登記到 Registry，讓目標 repo 選用。有多項可重用的 Python 服務資源時再組成 pack。批次入口、測試資料與 AI 紀錄腳本沿用 repo 指引。若試跑發現需要 MCP 或 plugin 提供的能力，再加入對應項目。
- [x] 將 workflow 和引用資源安裝在目標 repo，由既有 `AGENTS.md` 提供入口。[安裝位置、來源版本與啟動方式](workflow-install.md)
- [x] 從 takehome 開新 session 試跑，確認 agent 能找到 workflow、遵循原有 `AGENTS.md`，並能使用可用工具及 workflow 引用的 Skill。[試跑結果](workflow-install.md#新-session-試跑)

## 完成條件

從 takehome 的新 session 啟動後，agent 能讀取 `BRIEF.pdf` 與 `AGENTS.md`，找到 API、批次與測試入口，執行第一個重現檢查，並記下觀察結果或具體的環境阻礙。

## 資源實測

- **Python／pytest。** 系統 Python 3.11.2 缺依賴，沙箱內 pip 無法解析 PyPI。核准連網後，從 `requirements.txt` 安裝到暫存 venv。執行 `python -m pytest -q -p no:cacheprovider`，23 個測試通過，另有 1 個 Starlette／httpx 棄用警告。
- **批次 CLI。** `python3 batch/run.py data/subjects.csv -o /tmp/pilotfish-takehome-resource-check.csv` 跑完 20,000 筆。目標標的 `S17765` 為 388 萬、102 筆候選、15 筆採用。
- **Docker Compose／HTTP。** 沙箱內無法連 Docker daemon。取得權限後建置成功，但預設 8001 埠已占用。以獨立 Compose project 和暫存 override 綁定隨機 localhost 埠，再用 `curl` 送 `data/sample_subject.json`。`POST /estimate` 回傳 307 萬、102 筆候選、15 筆採用。`POST /report` 回傳 307 萬、15 列。HTTP 請求需要沙箱外執行。測完已移除本次容器與網路，takehome 工作樹維持原狀。
- 這些重現檢查可用既有 CLI 完成。安裝指南應記下 PyPI、Docker daemon、localhost 存取權限與埠衝突的處理方式。
