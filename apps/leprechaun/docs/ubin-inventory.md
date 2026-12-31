# Ubin 流程、工具與檔案盤點

[回到協作架構初稿](README.md) · Ubin `799176d` · Pilotfish `4019454` · 2026-12-30

以下路徑以 Ubin 根目錄為準，Pilotfish 連結指向此分支。盤點涵蓋工作方法、工具入口和版本控制邊界。沒有逐一測試外部工具，也沒有把產品資料、訪談原文和個人設定打包。表格左側描述現況，右側是拆分提案。

## 1　從開啟 Session 到交接

| Ubin 入口與現況 | 可共用的方法 | 留給專案或工具的部分 |
| --- | --- | --- |
| `AGENTS.md`、`CLAUDE.md`、`docs/AGENTS.md`、`apps/AGENTS.md` 分層指引 | Foundation 協作。按工作範圍讀取規則，先界定討論、編輯與提交權限 | Agent 入口語法、路徑、哪些決定要由人確認 |
| 主工作區共同討論，linked worktree 自主執行 | 協作模式和 Git 工作區選擇分開，明示指示優先 | Ubin 的預設提交權限、分支與工作區位置。[worktree Skill](../../lavi-skills/skills/worktree/SKILL.md) 另行提供 |
| `MODEL_PREFERENCES.md` 與 Session 建議 | 根據回饋校正偏好，換 Session 附進度、入口與起始問題 | 個人模型習慣、模型名稱和當下可用性 |
| `docs/README.md`、`docs/AGENTS.md` 的文件責任 | 手冊提供導覽，規則在主文件維護，其他位置引用。移動時檢查入鏈、附件、嵌入及父任務 | Product、Dev、Journal、TaskNotes 的實際分區，編號、附件與封存位置 |
| `ubin-journal`、`docs/journal/` 的每日多主題紀錄 | 先找最近脈絡，區分提案、決定、理由和未決事項。寫前重讀、去重、保留同時編輯 | 台北日期、繁中、H2、每日一篇、vault 連結 |
| 手冊「討論與待決問題」 | 一個問題保留一個來源。分開處理未定想法、有意追蹤、已約定檢查點和定案 | `#TBD` 標籤、TaskNotes 排程、定案後回寫 Product 或 Dev |
| `docs/tasknotes/` 和六個操作 Skill | 查重、建立、讀取、變更、完成、封存。拆工作，追蹤父子關係、範圍和完成證據 | TaskNotes 欄位、狀態、優先序、日期、`projects`、歸檔規則 |
| `ubin-sync-progress` 從對話、差異、驗證結果比對工作 | 每個檢查點一次。可無任務，匹配不明不改狀態，更新後讀回關係 | 何時觸發、是否同步父任務、任務後端、寫入範圍 |
| `commit-changes` 直接引用 `ubin-sync-progress` | Git 能力負責依目的分組、選取變更、驗證暫存區和提交結果 | Ubin 選擇提交前同步一次。純 Git 專案可略過，不讓提交依賴 Journal |
| 手冊「協作與交接」 | 指向有效規格、工作位置、已驗證結果、未決事項和下一步 | 產品交接才需要依序查 M、DS、UF、F。設計工作可直接連畫布 |

## 2　從訪談到交付

主要依據為 `docs/README.md`、`docs/product/` 各索引、`docs/dev/README.md`、`apps/AGENTS.md` 和畫稿規範。

| 階段及入口 | 可重用的能力與流程 | Ubin 自有內容 |
| --- | --- | --- |
| Research · `user-stories/interviews/`、`findings/` | 保留原始問答 INT，從可定位的引文形成 RF，區分觀察、推論與期待。研究可以停在此處 | 訪談、原話、研究結論、個人資料 |
| Product · `user-stories/`、`scenarios.md` | SC 描述情境，US 描述目的與價值。可獨立引用、多對多追溯，保留尚未證實的假設 | 故事清單、產品定位、詞彙、原則 |
| Product · `features/`、`user-flows/` | F 與 UF 並行演進，多對多引用 US。新增分支時檢查是否發現新需求 | 睡眠、日誌等行為決策與完整路徑 |
| Delivery · `milestones/M1/DS-01.md` | M 描述階段價值，DS 選出可走通的 UF 路徑與 F 深度。以結果決定本次範圍 | M1、跨日案例與交付承諾 |
| Design · `ubin-wireframe`、`wireframes/README.md` | 從使用者起點走到可觀察結果。比較方案，保留原稿、作者與未決問題。改共用元件前確認影響 | Dev. 與 Agent 署名、畫布尺寸、`components.excalidraw.md`、DS 走查圖和實際元件 |
| Delivery · Task 與 AC | 區分里程碑目標、交付路徑、可復用行為條件與單項任務完成條件。任務引用規格 | 編號、工作拆分、父任務、排程與負責人 |
| Engineering · `docs/dev/`、`apps/AGENTS.md` | 先釐清邊界、資料所有權、介面與不變條件。依風險檢查正常、無效和邊界案例 | Flutter 分層、Drift schema、Android widget、套件決策與測試指令 |
| Delivery · 實作驗收與回饋 | 依 AC 記錄版本、環境、預期、實際、證據和待複驗項。拆開規格改變、實作缺陷與單純進度變動 | 實測內容、任務狀態、產品與技術決策 |

**驗收證據有兩個可能的家。** Ubin 手冊指定 TaskNotes 保存每次驗證。[現有 feature-development](../src/workflows/feature-development.md) 要求規格旁的 acceptance.md。初版提議每次驗證只選一個主紀錄，其餘入口連回同一組 AC。若採 TaskNotes，需要一起調整驗收 Skill 與交接要求，不能假設現在就相容。

## 3　先複用哪些 Pilotfish 資源

- [Workflows](../src/workflows/) 已有 repository-understanding、architecture-discussion、feature-development、bug-fix。保留能從現成規格直接開始的路徑。研究、走查與交付規劃可各自先行。
- [Skills](../src/skills/) 已有 verify-acceptance、compose-response、capture-execution。執行日誌只記一次執行，Journal 解釋決策，驗收記錄提供結果。三者可連結，避免全文複製。
- [Assets](../src/assets/) 已有 acceptance、bug-fix-plan、execution-log、reproduction。依使用情境取用模板。更新原件時保留已填寫的產物。
- [Packs](../src/packs/) 已有 frontend、backend_python、flutter。現行 Pack 組合工具與 Skills。先用案例驗證是否需要承載跨流程預設。
- 此 Pilotfish worktree 有 `leprechaun.yaml`，但沒有安裝目錄 `.leprechaun/`。本次對照的是原始資源。這也是新 worktree 要檢查工具可用性的實例。

## 附錄 A　Ubin 的工具與安裝邊界

以下是重現 Ubin 環境時的查核清單。其他專案可沿用相同的流程，另選文件、任務與畫稿工具。

| 工具與可見入口 | 移植方式與檢查 |
| --- | --- |
| TaskNotes · `.agents/tasknotes/{README.md,tasks.py,test_tasks.py}` | 共享腳本、說明與六個 Skill 一起驗證。uv、Python 3.11+、PyYAML。CLI 可直接操作 Markdown。用臨時 vault 檢查路徑、日期、父子關係、封存與讀回 |
| Vault · `.obsidian/`、`.tasknotes/`、`mdbase.yaml`、`_mdbase/` | 這些本機路徑在此次 Ubin Git 清單中沒有追蹤檔案。先辨認實際使用的欄位與檢視，按需提供最小設定。確認 `/TaskNotes/Views/` 的忽略規則不會排除 `docs/tasknotes/` |
| 文件內協作 · `.codex/skills/`、`.claude/skills/` | 核對 [editor-skills](../../editor-skills/)、[obsidian-skills](../../obsidian-skills/)、[Obsidian plugin](../../obsidian-pilotfish-plugin/) 的來源與版本。分開處理編輯器命令、Markdown 評註、格式、Obsidian 連結與 Canvas |
| 畫稿 · `.codex/config.toml`、`docs/product/wireframes/`、`openpencil/ubin.fig` | Penpot 與 Excalidraw 有本機 MCP 設定。Excalidraw 操作包含指定圖、讀取場景、複製群組、匯出檢視。逐項確認可用性，保留原始畫稿。存在 fig 檔不代表必須安裝另一套工具 |
| Agent · Codex、Claude、Serena、VS Code | 追蹤的 `CLAUDE.md` 引用 AGENTS，`.vscode/launch.json` 另屬開發啟動方式。Codex 規則、Claude 本機設定、工具路徑與授權在各環境檢查。避免把同一 Skill 重複註冊 |
| 行動端 · `apps/client-mobile/`、`.agents/skills/` | 對照 [Flutter Pack](../src/packs/flutter.yaml) 與 [Registry](../src/registry/)。按任務選 Dart、Flutter、Android、裝置操作與測試。區分單元、widget、整合、原生及實機結果。Registry 有條目不代表裝置已連上 |
| Git 與交接 · 工作區、任務、附件 | 新 checkout 檢查任務正文、圖片、腳本與連結均可取用。個人 worktree、未追蹤稿件、快取與機器權限不納入共用包 |

### 本機 Obsidian 啟用清單

依 `.obsidian/community-plugins.json` 分組，共 15 項。啟用狀態只用來盤點，沒有證據顯示每個工作流程都需要它們。

- 任務與協作包含 tasknotes、obsidian-pilotfish-plugin、obsidian-git。
- 畫布包含 obsidian-excalidraw-plugin、excalidraw-mcp-antidian、advanced-canvas、tldraw。
- 閱讀與編輯包含 obsidian-outliner、obsidian-footnotes、obsidian-auto-link-title、obsidian-annotator、csv-lite。
- 個人環境包含 obsidian-style-settings、show-hidden-files、recent-files-obsidian。

## 附錄 B　Ubin 追蹤的 Skill 清單

從 `git ls-files '.agents/skills/*/SKILL.md'` 取得 70 個入口。依功能歸類，沒有據此推定來源、授權或實際使用頻率。外部工具優先記錄取得方式與版本。

### 協作與設計，拆出 Ubin 規則（4）

`commit-changes`、`ubin-journal`、`ubin-sync-progress`、`ubin-wireframe`。

### 任務操作，搭配共用 CLI（6）

`tasknotes-archive`、`tasknotes-complete`、`tasknotes-create`、`tasknotes-list`、`tasknotes-read`、`tasknotes-update`。

### 工程流程，與 Pilotfish 比對後整合（3）

`feature-development`、`start-implementation`、`verify-acceptance`。

### Dart 工具選配（15）

`dart-add-unit-test`、`dart-build-cli-app`、`dart-collect-coverage`、`dart-fix-runtime-errors`、`dart-generate-test-mocks`、`dart-migrate-to-checks-package`、`dart-resolve-package-conflicts`、`dart-run-static-analysis`、`dart-setup-ffi-assets`、`dart-use-doc-examples`、`dart-use-ffigen`、`dart-use-path-package`、`dart-use-pattern-matching`、`dart-use-primary-constructors`、`dart-write-documentation`。

### Android 與其他平台專項，依需求選配（42）

`adaptive`、`agp-9-upgrade`、`android-cli`、`android-for-cars-parked-apps`、`android-intent-security`、`android-jni-security`、`android-permissions-security`、`android-profiler`、`anr-audit-and-fix`、`appfunctions`、`camerax`、`credential-holder`、`credential-issuer`、`credential-verifier`、`display-glasses-with-jetpack-compose-glimmer`、`edge-to-edge`、`engage-sdk-integration`、`glance-appwidget-updates-and-memory`、`glance-canonical-layouts`、`ink-app-builder`、`ink-custom-brush-builder`、`ios-to-android`、`jetpack-compose-performance`、`leanback-to-compose-tv-migration`、`litert-lm`、`litert-runtime`、`media3-cast-integration`、`migrate-xml-views-to-jetpack-compose`、`ml-kit-genai-prompt-api`、`mlkit-agent-api`、`navigation-3`、`navigation-event`、`phone-number-verification`、`play-billing-library-version-upgrade`、`play-policy-insights`、`projected-hardware`、`r8-analyzer`、`restore-credentials`、`testing-setup`、`verified-email`、`wear-compose-m3`、`wear-widgets`。

**移植前需清理的例子**　`feature-development` 和 `start-implementation` 的描述仍提及 GPU Job Monitor。直接搬移可能讓 Agent 錯過觸發情境。逐一檢查專案名稱、相對連結、共用腳本、驗收位置與提交權限，並用另一個專案的任務測試。

## 4　Redesign 選用判準

2026-12-31 補充。前文保留原盤點。以下按「單獨採用時能交付什麼」判斷依賴。可以直接提供等價資料，無須先安裝產生它的流程。涉及寫入時都要知道目的地、有權限並能讀回，否則只交草稿，明示未寫入。

| 可獨立採用的方法與最小結果 | 必要條件與缺少時的停點 | 選配工具 | 專案自行決定 |
| --- | --- | --- | --- |
| 協作與交接，列出可接續的一步 | 缺授權只討論。缺版本或工作區就不能聲稱對方可重現修改 | Git、worktree | 主分支政策、模型偏好 |
| 知識整理，找到規則主文件 | 缺入鏈與附件清單可做索引，不能確認搬移完整 | Obsidian、搜尋工具 | 目錄、命名、封存地 |
| Journal，保留一次討論的理由 | 缺上下文不能代填理由。無法重讀現稿就停止合併 | Markdown 編輯器 | 日期、語言、每日多題 |
| 決策追蹤，區分提案與定案 | 需可引用的原問題，缺決策人確認不能改正式規則。約定複查才需追蹤位置 | 標籤、TaskNotes | 誰定案、何時排程 |
| 任務管理，建立可驗收工作 | 缺範圍或完成條件只擬草稿，無法查重就暫緩建立。找不到唯一父項時不掛關係 | TaskNotes CLI | 欄位、編號、狀態 |
| 進度同步，比對工作與證據 | 無任務可摘要。缺唯一匹配或相應證據不能改該項，未授權不能結案 | diff、任務後端 | 觸發點、父項結案權 |
| 提交，形成一筆可追溯變更 | Git 提交需要儲存庫、可辨識的差異與暫存範圍，混入他人變更先停 | worktree、同步 Skill | 是否先同步、是否推送 |
| 研究與需求，保留可追溯的觀察 | 無原始材料只能列假設，不能宣稱來自訪談 | 逐字稿工具 | INT、RF、US、SC 編號 |
| Feature 與路徑走查，可分別說明行為或走完案例 | 缺預期結果無法判斷行為對錯，缺起點無法重走路徑 | Canvas、畫稿工具 | 是否獨立寫 UF、署名與共用元件審批 |
| 里程碑規劃，圈定一次能用的範圍 | 缺使用目的與可觀察終點無法判定交付，案例可內嵌 | 文件、任務清單 | 是否另拆 DS |
| 工程與驗收，按條件留下結果 | 缺介面約定不能判斷相容性。缺對應環境、版本或實測只能列待驗 | Flutter、裝置、測試框架 | 技術棧、驗收主紀錄 |

### 用反例檢查拆分

- 只選決策追蹤。Ubin 的 `docs/journal/20261228.md` 記錄「先評分、日後才補睡眠」。若要求已有睡眠 Entry 就無法操作。`a6036d2` 同步修正 Feature、資料模型、詞彙與研究解讀。可移植的是用反例找出受影響的文件，日期歸屬留給 Ubin。別的專案可直接從 issue 取得反例。
- 只做交接。舊 Widget 路徑失效時，從 Ubin `f38cc43` 的搬移紀錄找回 `docs/archive/m2-add-observation/tasks/調整 Widget UI.md` 原件。記錄舊證據適用的版本，現版另列待驗。若只有未提交的工作區結果，交接時明列缺哪些檔案，不能保證新 checkout 可重現。
- 只做進度同步。驗證通過可記結果，父項仍有未驗條件就保留狀態。若只有 Journal 且沒選任務管理，留下待追蹤問題即可，不自動建立任務。
