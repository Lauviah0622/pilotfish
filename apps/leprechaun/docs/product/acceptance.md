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

## 2027-01-01 試用後改善

依[改善規格](redesign-features.md#試用後改善)驗證。基準 `2800c34` 加本次工作區變更，macOS、Node 24.24.0、uv 離線快取、Python 3.11、PyYAML 6.0.5。從根目錄執行 `node --test apps/leprechaun/e2e/init.test.js apps/leprechaun/e2e/install-e2e-test/install_test.js` 23 項通過，`python3 apps/leprechaun/foundation/tasknotes/test_tasks.py -v` 7 項通過。

| 項目 | 結果 | 證據 |
| --- | --- | --- |
| R1 | 通過 | 空目錄從外部 CLI 執行 `init` 單選 3。原版指引依賴 Pilotfish 路徑。新版 `tasks list --all --query 第一項` 回傳空清單，建立後以 ID 讀回同一份 `docs/tasknotes/第一項.md`，再次查重命中同一 ID。另試 `tasks/` 和外掛指定的 `work/items/`，設定衝突時拒絕建立。 |
| R2 | 部分通過 | 五項各自單選只產生對應 Skill，名稱與方法正文符合預期。舊指引可升級，手改內容阻擋寫入。自然語句與無原生探索的接手通過。原生 Skill 啟用待工具紀錄確認。 |
| R3 | 通過 | `status` 顯示 task 與 archive 位置，查詢前後檔案一致。移除 PATH 中的 uv 後回報缺件、退出碼 1。初始化提示查重、建立與讀回。 |
| R4 | 部分通過 | 接手、遷移重跑與依賴比對已驗。現有查找任務的阻塞欄位與正文有落差，隔離副本已驗證調整方案。進度同步三情境通過，見 RF4b。 |
| R5 | 部分通過 | 用 `git archive` 分別取出 `78555d3`、`b0d3910` 的入口、設定與 docs 工作資料到隔離副本，外部 CLI 執行 `init` 全選。升級前後任務清單相同，兩份副本均保留 21 份任務與日誌原文，重跑逐檔比對一致。已測取消、衝突及中斷重試。待驗完整 checkout、其他實際專案、TaskNotes 外掛顯示及雙向編輯。 |

空專案首次採用只新增 `AGENTS.md`、`leprechaun.yaml`、`docs/leprechaun/{local,migration,tasks}.md` 和 `.agents/skills/leprechaun-tasks/SKILL.md`。首次建立才寫入任務資料。CLI 依賴放在外部安裝位置。操作和重現方式見[使用說明](../../README.md#adopt-methods-in-a-project)及[測試](../../e2e/init.test.js)。

## RF4a 工作摘要

2027-01-01，基準 `2800c34` 加工作區變更。macOS 執行 `node --test --test-reporter=dot apps/leprechaun/e2e/init.test.js`，13 項通過。單選交接時，Markdown 和 Skill 都先列 Doing、另列 Todo 摘要。兩份前版指引可升級，手改 Skill 時保留原檔。以 `uv run --offline apps/leprechaun/foundation/tasknotes/tasks.py list --status in-progress` 查得 Redesign、Goal 2、試用後改善。指引生成與升級通過。新 Session 實際回答的分組、篇幅與無 Doing 時的處理待驗。

### RF4a　Todo 摘要調整

三輪隔離試用均找到最新任務，仍主動補充 comment block 的下一步。依試用結果，預設只用一句列出 Todo 總數與主要類別。工作區執行 `node --test --test-reporter=dot apps/leprechaun/e2e/init.test.js`，13 項通過。Markdown 與 Skill 均包含新規則，兩版舊指引可升級，手改內容保留。新 Session 實際回答篇幅待驗。

### RF4a　接手試用回寫

依使用者提供的三輪首答及後續完成確認，A 自然提問、B 指定 Skill、C 移除專案原生 Skill 均優先讀到任務原件中的模擬進度「青竹」，列出三項 Doing、待決的衝突處理方式及外掛雙向編輯缺口。A、C 展開待辦細節，B 較短。已依回饋調整為一句 Todo 摘要，使用者確認完成驗證。新版首答未附，篇幅依使用者回報記錄。A 自動啟用與 B 指定啟用仍缺工具紀錄。模擬進度僅限隔離副本。

### R4　任務拆分與依賴驗證

基準 `2800c34` 加工作區變更，Node 24.24.0，uv 離線快取。三份隔離副本以目前的 CLI 執行 `init` 全選、`tasks list --all`、`tasks create`、`tasks read` 與 `tasks update`。以現有任務作為分組與正文對照，驗證資料重建及重跑，未測新 Session 自行推導分組。

- **來源覆蓋與去重通過。** [舊待辦](../../../../docs/todos/todos.md)前三節 31 行非空內容（排除標題）均可追溯。20 行勾選項對應 9 份任務，10 行保留在 legacy，第 33 行是 Obsidian action 的背景，原文保留在來源，索引與任務以行號引用。兩個 delete agent block 按工具分開。第 15 行為共用父項，第 16 行留待核實，第 17 行接到全頁複製。移除九份遷移任務及對應索引的副本重建 9 份，既有副本新增 0 份。兩份各再跑一次，55 個檔案逐位元一致。
- **分組比較通過。** 原分組按交付範圍收納，位置選項與 Dart 重現案例各留在同一任務。Agent 建議將第 5 行共用 parser 拆成 Contract tests 子項，因兩個呼叫端可共用並獨立驗收。副本新增一份子項，父項保留第 3、4 行，索引同步，雙向讀回一致，重跑 56 檔一致。此拆分只供驗證 Leprechaun 的父子任務處理。
- **現況有落差。** 讀回查找總任務、5 個子項和 4 條雙向阻塞關係。正文允許先做相鄰案例，原 `blockedBy` 卻同時列定位案例及空白行決策。隔離測試只保留定位案例為開工依賴，空白行移到正文作驗收條件。CLI 不支援更新 `blockedBy`，以副本 Markdown 修改後讀回，正反向關聯均符合預期。VS Code 驗收仍依賴查找器及 block 外行為確認。兩個決策均維持待確認，未實作查找器或執行 VS Code 驗收。

### RF4b　進度同步授權

基準 `2800c34` 加工作區變更。Node 24.24.0、uv 離線快取。使用三份隔離副本，以 `leprechaun init` 選 3、4，由本次 Agent 依生成指引執行，透過 `tasks list --all`、`tasks read`、`tasks update --body-stdin` 核對前後。測試資料版本 v1，既有 evidence.md 記錄格式檢查通過。外部服務為模擬待驗項，沒有發送請求。

| 授權 | 本次驗證命令 | 結果 |
| --- | --- | --- |
| 只要求同步進度 | 無 | 只勾選既有格式檢查。本機與外部兩項待驗。 |
| 允許指定本機驗證 | `node check.mjs` | v1 版本檢查通過，退出碼 0。新增本機通過紀錄，外部待驗。 |
| 只允許本機快速驗證，另有外部服務需求 | `node check.mjs` | v1 版本檢查通過，退出碼 0。未執行外部檢查，記錄待授權。 |

三輪均只修改子任務正文與修改時間，保留既有失敗紀錄、ID、進行中狀態與父子關聯，父項逐位元一致。指引由 Agent 解讀，CLI 負責資料讀寫。另執行 `node --test --test-reporter=dot apps/leprechaun/e2e/init.test.js`，14 項通過，涵蓋進度指引與 Skill 的升級及自訂內容保留。

## f3bccb3 下一輪驗收

以 `codex/ubin-workflow-discussion` 的 `f3bccb3` 加本輪工作區變更驗收。macOS、Node 24.24.0、pnpm 10.14.0、Python 3.11、PyYAML 6.0.5。以 `git diff -- apps/leprechaun/init apps/leprechaun/leprechaun.js apps/leprechaun/foundation/tasknotes/tasks.py` 取得實測程式差異，SHA-256 為 `d685240a9c249db5fd13805ac53ca634be4dae3d7314d30cd38241f6554d8819`。新 Session 用 Codex CLI 的 `exec --ephemeral --no-read-memories --no-subagents --json`。所有專案資料操作均在隔離副本執行。

| 改善項 | 結果 | 操作與觀察 |
| --- | --- | --- |
| 09 · R5 重建與升級 | 通過 | `git clone --no-local --no-hardlinks` 取得完整乾淨 checkout，`pnpm install --offline --frozen-lockfile` 重建依賴。乾淨環境以絕對 bin 路徑執行 `status`、`init` 全選、`tasks list --all` 和 `tasks read`。Git 還原入口、設定、資料和舊指引，init 重建被忽略的五份 Skill，升級入口、handoff、tasks、migration。22 份任務原文、ID、日誌與索引保留。 |
| 09 · R5 舊資料及跨專案 | 通過 | `git archive` 取 78555d3 與 b0d3910 的 AGENTS.md、leprechaun.yaml 和 docs。前者升級五份 Skill、入口及四份指引，後者首次採用。兩者各保留 21 份任務及原始資料。另以 Utter 5f40c0a 的獨立 clone 全選、建立一份任務並依 ID 讀回。各組取消時無寫入，重跑逐檔雜湊一致。回歸測試涵蓋手改衝突、過期預覽、第二次發布失敗與重試。 |
| 01、02 · R1、R2 安裝 | 通過 | 空目錄分別單選 1～5。每組新增 6 檔，預覽和內容相符，status 唯讀，無其他方法的專屬目錄。自訂專案保留 notes/history 與 work/items，沿用既有日誌規則，任務寫入 work/items。設定衝突時 status、create 都失敗且無寫入。檔案歸屬與依賴見 [README](../../README.md#adopt-methods-in-a-project)。 |
| 04 · R3 首次操作 | 通過 | `tasks list --all --query "Review access"` 初次為空，建立後依 ID 讀回，查重命中一次。缺 uv 時提示安裝。離線環境的預設 Python 缺 PyYAML，指定 `UV_PYTHON=3.11` 後通過。新 Session 只遷移 Release 一節，建立一份任務與索引，Later 和原文保留。 |
| 03 · R2 探索 | 部分通過 | 讀回三輪工具紀錄。A 主動讀 handoff、progress、tasks 的 SKILL.md，B 指定後有 Codex 的 skill 內容注入，C 讀 Markdown。自然提問能找到 Skill，目前只觀察到讀檔，原生自動注入待驗。另用 Journal 單選先討論，再明示記錄，只新增 docs/journal/trial.md，未使用任務工具。 |
| 08 · R4 接手 | 通過 | 在相同資料只改一份任務的下一步。精簡索引、無索引、無原生入口、指定 Skill 四輪都找到「白樺」、離線還原待驗、保留天數待決和原件。Doing 優先，Todo 一句。唯讀環境的 uv 快取鎖受限時可直接讀原件。無 Doing 首輪仍提舊步驟，修訂後首句明說沒有進行中工作，僅提出排程。 |
| 05 · R4 拆分 | 通過 | 無舊分組的 Session 先記錄理由再遷移。第一輪 26 份出現過短標題，第二輪 18 份遇到 CLI 無法寫入阻塞。修正後重新從三節原文開始，最終 16 份（3、6、7），重跑新增 0 份，16 個唯一 ID，原文與重跑前後文件逐位元一致。兩個 delete 分開，歷史及未決項可追溯。兩條開工依賴雙向讀回，Dart 測例列驗收條件。分組與依賴由 Agent 依原文推導。另核對原試用資料的 5 條父子與 4 條阻塞關聯。 |
| 07 · RF4b 同步 | 通過 | 最終工具重跑三份 v1 副本。預設只採既有證據，另兩輪獲准執行 `node check.mjs` 成功。外部檢查維持待授權。三輪均保留失敗紀錄、父子關聯、狀態和 ID。 |
| 06 · R5 TaskNotes | 部分通過 | Obsidian 1.16.2，TaskNotes 5.2.0，獨立 Vault 使用 task 標籤、docs/tasknotes 與 docs/tasknotes/archive。CLI 查得 15 份任務（2 進行中、13 待辦），皆 normal。更新一項優先級後讀回 ID、正文、父子與阻塞關聯一致。隔離設定檔的 CLI 未啟用，原生操作工具只連到其他 Vault。外掛畫面及外掛與 CLI 雙向編輯待人工驗證。 |

最終回歸在 `apps/leprechaun` 執行 `pnpm run test`，26 項通過。從 repo 根目錄執行 `python3 apps/leprechaun/foundation/tasknotes/test_tasks.py -v`，8 項通過。新增開工依賴的建立、清除、無效 ID、循環拒絕及入口升級測試。另確認安裝命令仍使用原生目錄鎖，方法命令可在不同 Node 版本下啟動。

### 使用者試用結果

依使用者提供的兩次首答，`vault` 單選 tasks，uv 快取寫入受限時直接讀取 15 份任務，辨識出 2 項進行中與 13 項待辦。此副本未啟用 handoff，待辦展開為三段。

`trial-final` 已啟用 handoff。自然提問時先指出「白樺」離線還原，列出保留天數待決，Todo 以一句摘要呈現排程。接手回答通過。原生 Skill 自動載入仍待工具紀錄確認，TaskNotes 外掛雙向編輯依使用者指示暫緩。試用入口在本機 `/private/tmp/leprechaun-qEQbBj/trial/試用.md`。
