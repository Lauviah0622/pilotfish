---
status: in-progress
priority: normal
tags:
- task
id: fb67a045-49d3-44c4-8dc6-b4a952776b99
dateCreated: '2026-12-31T04:22:21.851+00:00'
dateModified: '2026-12-31T04:28:03.079+00:00'
---
# Leprechaun Redesign · Goal 1

**交接狀態**　2026-12-31 Goal 1 三階段規劃與審查已完成，停在 Phase 3，任務留待使用者確認。請先讀[首個 Milestone](../../apps/leprechaun/docs/product/redesign-first-milestone.md)末尾三項取捨。未授權 Goal 2，勿自動接續。

## 新 Session 從這裡開始

在 `codex/ubin-workflow-discussion` 核對分支、工作區與下表。使用者要求「建立 Goal 1」時，先查目前執行緒的 Goal，避免重建。以本任務的範圍與停點為目標，從第一個未完成步驟接續。只讀當階段必要資料，無需重播對話或重做研究。

| 階段 | 完成條件 | 進度與報告 |
| --- | --- | --- |
| 1 · Ubin 工作方法 | 依[既有盤點](../../apps/leprechaun/docs/ubin-inventory.md)補缺口。區分可獨立採用、必要依賴、選配工具與專案慣例。必要依賴需說明缺少時哪步不能完成。 | [完成 · 報告 1](../../apps/leprechaun/docs/reports/redesign-phase-1.md) |
| 2 · Features | 描述能力、預期行為、邊界與例子。涵蓋選用、初始化、AI 遷移、日常使用、本地調整及經驗回饋，區分首版和後續。 | [完成 · 報告 2](../../apps/leprechaun/docs/reports/redesign-phase-2.md) |
| 3 · 首個 Milestone | 規劃在 Pilotfish 根目錄執行 `leprechaun init` 後開始使用的最小範圍。列出可觀察的驗收案例、排除項與待決取捨，說明 AI 遷移驗證到哪一步。 | [完成 · 報告 3](../../apps/leprechaun/docs/reports/redesign-phase-3.md) |

**停點**　三階段連續執行，交付摘要、報告連結、提交與待決事項後結束 Goal 1。等使用者確認再進 Goal 2（Phase 4 架構、拆任務與實作）。本輪只寫規劃文件，不執行初始化或遷移，不改程式、Ubin 或其他 worktree，不合併 main、不 push。

## 已確認的產品方向

- 先開發 Leprechaun，再由使用者於 Pilotfish 互動選用、預覽、確認初始化。保留既有資料。接著另開 AI Session 盤點與遷移，讓後續工作能接續。先不處理 monorepo 分工與多人需求。
- 個人使用，產品只維護 Feature、Milestone。操作例與驗收直接寫在其中。省略獨立 Research、User Story、User Flow、DS、Wireframe 文件。避免把 Ubin 全套流程變成前置要求。
- 從零推導，現有架構僅供參考。分開工作方法、專案規則與工具。保留選擇性採用與回饋改善的可能，尚未決定資源格式或版本機制。
- [M1 試用](M1.md)驗證過新 Session 接手及任務讀回，未證明完整遷移或自動結案安全。[舊 M2](M2.md)與分支 codex/leprechaun-m2-init 另有規劃，保留原紀錄與編號，不接續其實作。

## 檢查點與成本

每階段自查後開一位獨立唯讀 reviewer（gpt-6.3-astra、low、fork_turns=none），只給目標、限制、相關路徑與差異。預設一輪，重大問題才針對性複查一次。主 Agent 判斷與修正，遇到中斷記下已完成的審查，避免重跑。

每階段在 apps/leprechaun/docs/reports/ 留一份短報告，列結論、規格連結、驗證、review 處置和未決事項。更新上表與下一步，按目的 commit，回報摘要後繼續。可逆細節自主決定，實質阻礙才提前詢問。換 Session 時用 git log 核對提交。

## 需要案例時再查

- Ubin 本機 ../ubin/ubin，docs/journal/20261228.md 與 a6036d2 可追查反例如何修正產品規則。移植判斷方式，保留專案自己的答案。
- 同一 repo 的 f38cc43 保留搬到 archive 的 Widget 驗收證據。斷鏈不代表未驗收，舊版通過也不能證明現版。交接要分清工作區與已提交版本。
- [Pilotfish 舊待辦](../todos/todos.md)混有取消、部分完成與存疑項目，適合檢查 AI 是否誤轉任務。[結案權限案例](../journal/20261230.md#m1-驗收子任務由誰結案)可檢查是否把驗證通過當成授權。
