# Bug Fix Workflow 第一輪迭代

用估價面試題當作 testcase，同時驗收兩個結果：解決票上的 bug，以及確認 Pilotfish 的 workflow 能支援從接票到交接的完整修復過程。

目前 Leprechaun 的 [Feature Development](../../../apps/leprechaun/src/workflows/feature-development.md) 從確認規格開始，還沒有 Bug Fix workflow。這張票從症狀開始，執行者需要先重現並查證，才能定出有依據的預期行為和驗收條件。

## Testcase

題目來源為本機 `/Users/lavi/Code/playground/takehome/BRIEF.pdf`，實作與交付依該 repo 的 `AGENTS.md`。

- 同一個標的「台中市西區大業路 2 號 6 樓之 13」，回報指出單筆 API 顯示 307 萬，批次為 388 萬。CO 想知道該採信哪個估值。
- 畫面顯示 102 筆比價案例，報表印出 15 筆。CO 想知道是否漏印。

## 迭代步驟

1. 在 Leprechaun 定義獨立的 Bug Fix workflow，重用既有的驗收方法。
2. [搭建 takehome repo 可使用的 Bug Fix workflow](setup-takehome-workflow.md)。
3. 照第一版跑完整張票，依序接票、重現、查因與確認預期、修正、驗證、交接。
4. 記錄額外提示、人工決策及卡點。把每項觀察連到實際發生的步驟，作為下一輪調整和重跑的依據。

## Bug 驗收

- [ ] **重現。** 使用相同標的欄位與資料版本，記錄修正前的 API 和批次估值、候選數、採用數及報表列數。
- [ ] **根因與正確結果。** 用程式行為、資料或獨立計算說明估值分歧的原因，驗證哪個結果符合估價規則，並說明 102 筆與 15 筆的意義及報表是否漏印。
- [ ] **修正與回歸。** 回歸測試在修正前能抓到問題，修正後通過。從實際入口確認 API、批次與報表符合各自預期，既有測試也通過。
- [ ] **影響與交付。** 用可重跑的方法量出影響範圍，寫清楚量測涵蓋的資料。確認 brief 指定的程式碼及新增測試、`WORKFLOW.md`、`ROOT-CAUSE.md`、`回票.md`、`NOT-DONE.md` 和原始 `ai-log/` 齊備。讓 CO 看得懂答覆，面試官能追查判斷依據。

## Workflow 驗收

- [ ] **能從症狀開始。** Pilotfish 有明確的 Bug Fix 入口，引導執行者重現、留下基線、查證假設，再定出預期行為與回歸條件。
- [ ] **能用證據走完全程。** 實際走完接票到交接。從修正與回票能追溯到原始症狀、查證結果及測試。
- [ ] **能安裝到目標 repo，並與既有 Skills 和 `AGENTS.md` 搭配。** 定義 repo 層級的安裝位置、安裝步驟及啟動方式。在目標 repo 實際安裝並啟動，驗證 agent 仍會讀取並遵循既有 `AGENTS.md`，且能在適合的步驟呼叫 repo 已有的 Skills。記下 workflow 指引與 repo 約定衝突時的處理方式。若試跑 repo 缺少既有 Skill，用測試 fixture 驗證 Skill 整合。
- [ ] **能遵循目標 repo 約定。** 接票時讀取 repo 指示與交付要求，在適當階段落實。這次以失敗測試與修正分開提交，以及保留原始 AI 對話紀錄來驗證。
- [ ] **能支持下一輪迭代。** 記下每次額外提示、人工決策及卡點，指出發生在哪一步、下一輪要調整什麼，以及如何檢查改善。

兩組驗收各自判定。若修好 bug 的關鍵步驟靠臨時提醒才完成，bug 可通過，workflow 對應項目仍待改善。若流程清楚記錄環境阻礙，該項流程行為可以驗收，受阻的 bug 驗證仍列為待驗證。

## 已有證據

- 批次以 `python3 batch/run.py data/subjects.csv -o /tmp/pilotfish-takehome-baseline.csv` 跑完 20,000 筆。目標標的 `S17765` 的結果為 388 萬、102 筆候選、15 筆採用。
- 本機 Python 環境缺 FastAPI，API 的 307 萬及報表的實際輸出待重現。估值根因與影響範圍待查證。
