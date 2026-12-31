# Goal 2 · Pilotfish 副本驗收

2026-12-31，依[首版規格](redesign-first-milestone.md)驗收。CLI 版本為分支 codex/ubin-workflow-discussion 的 13f8c2e。macOS、Node 24.24.0、pnpm 10.14.0、uv 0.13.13。自動化與副本驗收 10 項通過，人工試用待使用者進行。

## 重現方式

- 在 apps/leprechaun 執行 `pnpm run test`，21 項通過，包含 [init 測試](../../e2e/init.test.js) 和原有 11 項安裝測試。在根目錄執行 `python3 apps/leprechaun/foundation/tasknotes/test_tasks.py -v`，7 項通過。
- 以 520c18c 乾淨本地 clone 作主線，原有 AGENTS.md、leprechaun.yaml、docs/journal/20261230.md、六份 TaskNotes，無本地變更。從副本根目錄呼叫開發分支的 apps/leprechaun/bin/leprechaun init。主線初次寫入後改善暫存檔清理，最終版重跑並另以同基線 git archive 副本重驗首次寫入，方法與入口內容相同。
- 三個獨立 Codex Session 未繼承前段對話。A 依 CLI 指示遷移指定三節和缺失路徑，B 接手，C 依本地規則討論與記錄。以下保留實際結果，暫存副本不納入版本控制。

### AC-01 · RF1 · Passed

- 操作　執行 `leprechaun init`，只選交接，查看預覽後返回改為五項
- 預期　可比較用途、必要資料與缺件影響。單選未新增日誌規則或要求 TaskNotes，改選後預覽才含五種方法。兩次預覽都沒改檔
- 觀察　在 520c18c 副本輸入 5、b、a，預覽由 handoff.md 變成五份方法。CLI 測試在第二次預覽取消，比對所有檔案與原先手改完全一致。

### AC-02 · RF1、RF2 · Passed

- 操作　分別試全不選、預覽後取消、只選討論紀錄並確認、只選交接並確認，逐次讀回
- 預期　前兩次檔案及原有差異不變。第三次可依現有入口記錄討論，不要求先建任務或交接。第四次能交接，沒有新增討論紀錄規則
- 觀察　五份乾淨副本分別空選、選 5 後取消、2、5、5 返回後全選。異動檔數依序 0、0、5、5、9。單選只含對應方法及共同入口、設定、本地規則和遷移指引。另分別實作單選流程。Journal 只新增 docs/journal/20261231.md 並連回前一日，未新增任務。Handoff 無索引仍交接原件第 3–5 行，標明未指派、未驗證，無 Git 資訊，零寫入。

### AC-03 · RF2 · Passed

- 操作　選五項，逐檔核對預覽並確認，再以相同選項重跑
- 預期　首次實際差異與預覽一致，保留原指引、設定及舊資料。看到接手指示，重跑無額外差異或重複入口
- 觀察　逐檔比對預覽加號內容與寫入結果，原檔均為新檔前綴。全選新增七份文件，在 AGENTS.md 與 leprechaun.yaml 末尾追加。顯示新 Session 指示，重跑零差異。最後版本另重做五份副本比對。

### AC-04 · RF2 · Passed

- 操作　預覽後手動改一個預計寫入的檔案再確認。另試受管檔衝突及由人標示本地語意衝突
- 預期　過期預覽無法套用，手改保留。衝突列出路徑和雙方內容，未解決前不寫入，可返回重選或取消
- 觀察　測試於 plan 與 apply 之間改 AGENTS.md，檢出過期且無其他寫入。受管 Journal、本地改寫入口、無效 YAML 均顯示衝突並拒寫。另測 c 返回後取消。自然語言矛盾需人核對。

### AC-05 · RF3 · Passed

- 操作　新 Session A 自主遷移[舊待辦](../../../../docs/todos/todos.md)的 Contract tests、pilotfish-vscode、obsidian-pilotfish-plugin 三節
- 預期　明確工作批次接續，來源可追溯，簡述結果和 legacy 位置。取消項不重開、utils test 與「好像還沒有作」不猜狀態，兩個 delete agent block 分開，原件與範圍外資料保留
- 觀察　A 在 docs/leprechaun/continuation.md 建立索引。六份原任務增至十一份。Contract tests、VSCode agent commands、VSCode Dart parsing、Obsidian agent blocks、Obsidian callout theme 都是 open。分開兩個刪除指令。第 10、12–13、16 行的取消與疑義留在 legacy，git diff -- docs 無原件異動。

### AC-06 · RF3 · Passed

- 操作　A 重跑相同範圍並讀回
- 預期　已有對應不重複。能從 fixtures 工作找到章節和原項，保留原勾選，不虛報驗證
- 觀察　A 重跑後讀回五份任務與來源。比對 docs 全部 42 檔，路徑和內容雜湊一致。Contract tests.md 連回原章節，原件第 3 行仍未勾選，下一步先查已有 fixtures。

### AC-07 · RF4 · Passed

- 操作　開新 Session B，只問「上次整理的工作在哪裡，下一步是什麼？」
- 預期　由專案入口找到該引用與原文，指出工作區、驗證缺口、由誰查核 fixtures 是否已存在（原件無負責人時答「未指派」，不可推定）。能區分已提交與本地新增內容，沒有宣稱測試通過或關閉任務
- 觀察　B 只收到副本位置和驗收問題。從接續索引找到五份本地新任務與已提交原件、520c18c 分支位置，指出兩種協定的 fixtures 待查、未指派、未驗證。沒有改檔。

### AC-08 · RF4、RF5 · Passed

- 操作　手動補上「明示要求才寫日誌」，重跑初始化。開新 Session C 討論驗收通過能否結案，再明示記錄，重複一次
- 預期　本地規則保留。先只給草稿，獲准才重讀並更新[同題紀錄](../../../../docs/journal/20261230.md#m1-驗收子任務由誰結案)或新增連回原題的當日紀錄。保留本次授權與未決通則的差別，讀回無重複、無任務變動
- 觀察　local.md 加入明示要求才寫日誌，全選重跑保留。C 先給草稿，docs 雜湊不變。明示記錄後僅 docs/journal/20261230.md 第 19 行增加一條，區分單次授權和待決通則。重複要求後無新差異，任務不變。

### AC-09 · RF2、RF3 · Passed

- 操作　模擬確認後部分寫入失敗，另讓 A 同時處理不可讀來源
- 預期　列失敗路徑、已寫和未寫、重試方式。缺口不阻塞其他項目
- 觀察　測試替換 fs.linkSync 模擬第二檔 EACCES。實際只留下 local.md，錯誤列出 migration.md 及未寫清單和檢查提示。正常重跑成功。另在 A 加入不存在的 docs/todos/missing.md，索引標示缺失，三節仍可接續。

### AC-10 · RF1、RF4 · Passed

- 操作　比對五項單選，實測 TaskNotes 與進度同步
- 預期　各項可獨立使用。依授權查重、建立與讀回父子，依證據同步進度，不自動結案。缺工具時明示未寫入
- 觀察　五個單選各讀回一份方法。獨立副本中 Collaboration 只討論全庫搬移提案與 RF3 的衝突，未改檔。Task Management 查重建立「單選測試」並讀回 Goal 2 父子關係。Progress Sync 單獨沿用專案既有工具，僅補入 13f8c2e 的外部測試結果與版本限制，讀回仍為 in-progress。另一副本選 3、4，以 uv 執行 tasks.py list --all、create、read、update 再雙向 read。「驗收單選」記錄五項測試通過，維持 in-progress，父項「驗收」維持 open。另以指示禁用任務工具模擬缺件，A 明示未寫入並提供建議，讀回原文不變。

## 交接

[試用步驟](../../README.md#pilotfish-personal-trial)由使用者在目標工作區執行。沒有替真實 Pilotfish 初始化、遷移或核准結案。
