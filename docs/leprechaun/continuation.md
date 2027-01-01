# Pilotfish 待辦接續

## 2027-01-01 優先處理 Leprechaun

從[下一輪執行計畫](../tasknotes/Leprechaun%20試用後改善.md#下一輪執行計畫)接手，先核對提交版本與工作區差異，再做第 09 項乾淨重建。既有證據見[驗收報告](../../apps/leprechaun/docs/product/acceptance.md)。

## 2027-01-01 接續 comment block 查找

**第一步**　從[定位案例](../tasknotes/建立相鄰%20comment%20block%20定位案例.md)接手。先用 `rg --files | rg 'fixture|findAgentActionLine'` 盤點可重用的測例，對照[現有測試](../../apps/vscode/src/test/findAgentActionLine.test.ts)和[六行範例](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)。取得實作授權後，沿用 [Contract tests](../tasknotes/Contract%20tests.md) 的案例，補齊 Markdown、Python 連續 `#` 和 TypeScript 單一 `/* … */` 的逐行預期範圍。先做相鄰標記，待決案例另列。

分支 `codex/ubin-workflow-discussion`，試用基準 `f79d927`。接手時請使用包含本索引、Journal 和 TaskNotes 的版本。[總任務](../tasknotes/Markdown%20與程式碼的%20comment%20block%20查找.md)與定位案例進行中，其餘四項待開始，全部未指派。

**已確認**　相鄰 callout 中，游標在第 4 行應命中第 3～4 行的 `For User`，指令複製 `note.md:4`。共用查找器的設計仍是提案。對照 [Markdown 協定](../../apps/obsidian-skills/skills/obsidian-pilotfish-skills/markdown-comment-protocol/SKILL.md)與[程式碼協定](../../apps/editor-skills/skills/editor-commands-protocol/SKILL.md)決定各格式的邊界。

**已驗證**　以 `tsc` 編譯[現有查找器](../../apps/vscode/src/utils/locators/findAgentActionLine.ts)，在 Node 逐行測試行尾游標。第 4 行的回傳值換算成從 1 起算的行號後，Markdown 無結果、Python 第 1 行、TypeScript 第 5 行。完整結果在定位案例。Markdown 會由[複製指令](../../apps/vscode/src/subscriptions/makeAgentCommand.ts)回退到游標行。工作區缺少 `apps/vscode/node_modules`，完整單元測試與實際剪貼簿驗收待執行。

**待決與依賴**　請使用者確認[空白行邊界](../tasknotes/確認%20comment%20block%20空白行邊界.md)和[游標在 block 外的行為](../tasknotes/確認游標在%20block%20外的指令行為.md)。[共用查找器](../tasknotes/實作共用%20comment%20block%20查找.md)可先處理相鄰案例，驗收需補上空白行規則。查找器完成且 block 外行為確認後，再[驗收 VS Code 複製結果](../tasknotes/驗收%20VS%20Code%20回覆行號複製.md)。

## 原待辦遷移索引

**原第一步**　[Contract tests](../tasknotes/Contract%20tests.md) 的負責人未指派。先查核 Markdown 與 source comment protocols 的固定 fixtures 是否已存在，再列缺口。

來源為 [docs/todos/todos.md](../todos/todos.md)。下列行號對應 `pilotfish-ubin-workflow-discussion` 的 `codex/ubin-workflow-discussion` 分支，基準 `f79d927`。遷移建立的 9 份任務皆未指派。僅核對遷移內容，實作、依賴及測試結果未核實。原標記保留，未換算優先級。

## [Contract tests](../todos/todos.md#contract-tests)

| 原行 | 原項 | TaskNotes | 下一步 |
| --- | --- | --- | --- |
| 3、4、5 | - [ ] 建立固定 fixtures，涵蓋 Markdown 與 source comment protocols。 → - [ ] 測試 formatter、block locator 與 router。 → - [ ] 實作獨立的 `validate-protocol` parser，供 contract tests 與 agent e2e assertions 共用。 | [Contract tests](../tasknotes/Contract%20tests.md) | 先查核是否已有涵蓋兩種協定的固定 fixtures，列出缺口。 |

## [pilotfish-vscode](../todos/todos.md#pilotfish-vscode)

| 原行 | 原項 | TaskNotes | 下一步 |
| --- | --- | --- | --- |
| 15、17 | - [ ] make agent command → - [ ] 複製整個頁面的 agent block #T1 | [VS Code 全頁複製 agent block](../tasknotes/VS%20Code%20%E5%85%A8%E9%A0%81%E8%A4%87%E8%A3%BD%20agent%20block.md) | 先核對 make agent command 的全頁範圍。 |
| 18 | - [ ] delete agent block #T0 | [VS Code 刪除 agent block](../tasknotes/VS%20Code%20%E5%88%AA%E9%99%A4%20agent%20block.md) | 確認游標所在 block 的邊界。 |
| 20 | - [ ] agent block ref file intellesense #T0 | [VS Code 檔案引用補全](../tasknotes/VS%20Code%20%E6%AA%94%E6%A1%88%E5%BC%95%E7%94%A8%E8%A3%9C%E5%85%A8.md) | 確認 agent block 中檔案引用的寫法。 |
| 21、22、23、24 | - [ ] 複製的指令：用作指定檔案存取的位置 → - [ ] 指到檔案： → - [ ] 指到特定行數 → - [ ] 指到特定 markdown | [VS Code 複製指令指定位置](../tasknotes/VS%20Code%20%E8%A4%87%E8%A3%BD%E6%8C%87%E4%BB%A4%E6%8C%87%E5%AE%9A%E4%BD%8D%E7%BD%AE.md) | 先釐清「特定 markdown」的定位單位。 |
| 25、26、27 | - [ ] dart 的解析有問題 → - [ ] 新增 dart 的 test case → - [ ] start 的 line 辨識不到 | [VS Code Dart 起始行解析](../tasknotes/VS%20Code%20Dart%20%E8%B5%B7%E5%A7%8B%E8%A1%8C%E8%A7%A3%E6%9E%90.md) | 先用 Dart 範例重現起始行未辨識的情況。 |

## [obsidian-pilotfish-plugin](../todos/todos.md#obsidian-pilotfish-plugin)

| 原行 | 原項 | TaskNotes | 下一步 |
| --- | --- | --- | --- |
| 32、33、34 | - [ ] agent block action => 採用 跟 action:do 一樣的邏輯 #T0 → - [ ] 需要訂定語法 | [Obsidian agent block action](../tasknotes/Obsidian%20agent%20block%20action.md) | 先對照 action:do 訂定語法。 |
| 35 | - [ ] delete agent block  #T0 | [Obsidian 刪除 agent block](../tasknotes/Obsidian%20%E5%88%AA%E9%99%A4%20agent%20block.md) | 確認 Obsidian 中目標 block 的邊界。 |
| 36、37、38 | - [ ] summarize current range → - [ ] 需要有 pending... status → - [ ] 先弄個 start  / close sign | [Obsidian 摘要目前範圍](../tasknotes/Obsidian%20%E6%91%98%E8%A6%81%E7%9B%AE%E5%89%8D%E7%AF%84%E5%9C%8D.md) | 先定義 start 與 close 標記。 |

## Legacy

原件全留在 [docs/todos/todos.md](../todos/todos.md)，以下未另建任務，待核實項均未指派。

| 章節與行號 | 原項與處理理由 |
| --- | --- |
| pilotfish-vscode 9、11、14 | `[x]` keyword 對齊 editor-skill、游標在 block 內自動複製 command、重構行號邏輯（2026-09-30）。保留完成紀錄，未重新驗證。 |
| pilotfish-vscode 10 | `[-]` 全檔處理所有 block 的指令於 2026-09-30 取消，原註改用複製全部行號。與第 17 行的全頁複製不同。 |
| pilotfish-vscode 12–13 | `[x]` utils test 同時註明「一部分弄好了」，先核對實際覆蓋與產模版測試的必要性。 |
| pilotfish-vscode 15 → 16 | `[ ]` make agent command 下無 block 或 action 時複製行號與檔名、直接回答而不寫回檔案 #T0。原註「好像還沒有作」，先分別確認複製和回答行為。 |
| pilotfish-vscode 19 | `[ ]` summarie agent block #T1 可能成為 action，先釐清操作方式。 |
| obsidian-pilotfish-plugin 39 → 40 | `[ ]` custom agent callout theme 與 `[ ]` 調整格式引用的 `docs/protocol-command.md:44` 已缺失。先找回格式依據或確認替代規格，再接續主題與格式工作。 |
