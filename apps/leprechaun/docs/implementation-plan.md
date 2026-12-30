# Leprechaun 交付計畫

2026-12-30 · [M1 結案紀錄](../../../docs/tasknotes/M1.md) · [M2 接手任務](../../../docs/tasknotes/M2.md) · [討論紀錄](../../../docs/journal/20261230.md) · [架構提案](README.md) · [Ubin 盤點](ubin-inventory.md)

## M1　Pilotfish 用自己的協作方法開發 Leprechaun

## 目標與範圍

讓另一位協作者在新的 Session 或 worktree 接手一項真實工作，能找到需求、決策理由、工作進度和驗收證據，知道下一步由誰處理。先在 Pilotfish 內跑通，再把經過驗證的做法提供給其他 repo。

沿用 Ubin 的需求探索、產品規劃、工程開發、工作管理與驗收。Leprechaun 的使用流程涵蓋 CLI、Agent 對話、文件操作與跨 repo 協作。M1 省略 UI 設計、Wireframe、Prototype 與視覺走查。架構提案中的畫稿案例保留作為其他專案的適用性對照。

## 專案如何運作

Pilotfish 共用一套協作約定、每日 Journal 和任務管理。各 app 自行維護產品與工程決策。以下為預計建立或沿用的結構，按實際工作增加文件。

```text
pilotfish/
├── AGENTS.md
├── docs/
│   ├── README.md
│   ├── AGENTS.md
│   ├── journal/
│   ├── tasknotes/
│   └── archive/
└── apps/leprechaun/
    ├── docs/
    │   ├── README.md
    │   ├── product/
    │   │   ├── user-stories/
    │   │   ├── features/
    │   │   ├── user-flows/
    │   │   └── milestones/
    │   └── dev/
    └── foundation/
```

- 根目錄的 Agent 指引連到專案手冊和所需方法。保留既有工作流程與歷史待辦，必要時補引用，不全面搬遷或重建任務。
- Journal 保留討論、替代方案和理由。定案後由產品或工程文件維護有效規則。任務追蹤執行狀態，連回規格和證據。
- 試用資源放在 Git 追蹤的 foundation 目錄。新 worktree 不應依賴原機器被忽略的 .agents 或 .leprechaun 目錄才能找到試用方法。維持現有 CLI 和預設安裝內容。

## Foundation v0.1

每項能力寫明何時使用、輸入、操作、預期結果與驗證案例。需要 Agent 重複執行的操作再提供 Skill。

| 能力 | 第一版責任 |
| --- | --- |
| Collaboration | 區分討論、編輯與提交權限，說明主工作區與委派工作區的協作預設，明示要求優先 |
| Knowledge Management | 指定各類資訊的維護位置，規範引用、更新、搬移與封存 |
| Journal | 每日多主題，跨日引用，寫前重讀，保留並行修改 |
| Decision Tracking | 區分想法、待追蹤問題和已約定的檢查點。定案後回寫規格並結束追蹤 |
| Task Management | 查重、拆分工作、建立關聯，依完成條件與證據更新狀態 |
| Progress Sync | 每個檢查點比對討論、實際變更與驗證結果。無對應任務可保留討論，匹配不明不改狀態 |
| Session Handoff | 提供有效規格、任務、已驗證結果、未決問題、負責人及下一步 |

### 工具與專案規則

Workflow 定義要完成的工作與可觀察結果。Project Policy 決定誰能核准、如何分工、何時結案。Integration 處理查詢、權限、欄位、寫入與讀回。共用流程不寫死工具、文件語法或個人路徑。

第一個整合沿用 Ubin 的 TaskNotes Python CLI、隔離測試和六個操作 Skill，包含列出、讀取、建立、更新、完成、封存。清除專案名稱及路徑假設，保留設定讀取與安全檢查。以 uv 執行，記錄 Python 3.11+、PyYAML 等依賴。缺少工具或寫入權限時，列出待執行內容與未完成狀態。

每次驗收只指定一份主紀錄。試用流程由驗收任務保存各 AC 的環境、步驟、預期、實際與證據。若沿用要求 acceptance.md 的既有流程，則以該報告為準，任務只連到結果。保留[既有遷移驗收報告](../acceptance.md)。

## 用這套方法規劃 Leprechaun

1. 保留研究來源與發現，區分已知需求和待驗證推論。把可獨立引用的 User Story 作為需求基礎。
2. 分別整理 Feature 與 User Flow。兩者可多對多引用故事。以使用者的起點和可觀察結果描述流程。
3. Milestone 定義階段價值。Delivery Scope（DS）選出本次能走通的路徑、能力深度及驗收條件（AC）。
4. 依 DS 拆分工作，實作後逐條驗收。規格改變時更新決策與受影響的 AC，缺陷則保留重現與複驗結果。

第一批需求涵蓋新專案初始化、既有專案局部採用、選擇流程與工具、在專案修改並驗證方法、回饋 Pilotfish、安全取得更新。這份清單描述完整產品方向，M1 只承諾下列五段交付。

## M1 交付與驗收

| 交付 | 驗證情境與通過條件 |
| --- | --- |
| DS-01 專案協作環境 | 從乾淨 checkout 開啟新 Session，只靠 repo 入口找到手冊、產品方向、目前工作、相關決策及必要資源 |
| DS-02 討論與決策 | 提出一個流程問題，約定複查後跨 Session 接續。定案時能追溯理由、找到更新後的正式文件，且沒有重複追蹤 |
| DS-03 工作管理 | 建立父子任務，記錄一項通過與一項待驗證結果，同步後讀回關係與狀態。重跑不重複建單，不提前完成父任務 |
| DS-04 開發與交接 | 用這套方法完成一項真實工作，優先採用 TaskNotes 整合。另一個 Session 或 worktree 能從規格接續到複驗，找到唯一的驗收紀錄 |
| DS-05 單人工作流程 | 以 DS-03 為例，單人能用 TaskNotes 查重、記錄驗收結果、保留待驗證狀態並在接手後讀回。共用流程描述工作目的與結果，工具指令由 TaskNotes 操作指引維護。 |

先完成 DS-01 與 DS-02，再以 DS-03 的實作驗證 DS-04，最後對照 DS-05。團隊使用 TaskNotes 與改用 GitHub Issues 兩種情境，待有實際多人協作需求時再新增流程與驗收。見[範圍決策](../../../docs/journal/20261230.md#ds-05-多人協作何時納入)。

交付前執行 TaskNotes 臨時 vault 測試與 Leprechaun 的 pnpm test 安裝、更新 E2E。檢查文件連結、Skill 的相對路徑與跨專案名稱，確認舊待辦、產品文件及驗收歷史仍可讀。未實測項目標為待驗證，不能以提交紀錄替代。

## M2 跨 repo 初始化

使用者在目標 repo 選擇需要的工作方法，初始化後開啟新的 Codex Session，就能從專案入口開始工作。既有專案要保留原本的指引與資料。

[現有 install](../INSTALL.md) 已能指定目標、選用 Workflow、Skill 和 Pack，建立 manifest 與 Agent 入口。M1 的 [foundation](../foundation/README.md) 還在 Pilotfish 內試用。M2 要釐清如何將這些協作方法納入選用與安裝。

### 操作構想（待討論）

1. 進入目標 repo，執行類似 `leprechaun init` 的操作。比較擴充既有 install 與新增 init 兩種入口。
2. 選擇協作能力（專案手冊、Journal、決策追蹤、任務管理、Session 交接）、開發流程（功能開發、修錯、架構討論）、獨立 Skill 與工具整合（例如 TaskNotes）。選單分組、預設值和依賴處理待定。
3. 確認會建立或更新的內容，完成後查到啟用清單。開新 Session，從 AGENTS.md 找到已選方法，實際完成一項工作。

第一個候選驗收案例是在另一個 repo 選用任務管理與 TaskNotes，讓新 Session 建立並讀回一筆任務。再以已有 AGENTS.md 和專案筆記的 repo 檢查原內容是否保留、重跑是否重複寫入。下一個 Session 與使用者確認交付範圍與 AC。

## 後續方向

| 階段 | 預期成果 |
| --- | --- |
| M2 | 讓其他 repo 選擇需要的能力，支援初始化與既有內容整合 |
| M3 | 比較安裝基準、本地與上游版本，驗證修改、回饋、審查、更新與衝突保留的完整往返 |
| M4 | 依需求擴充 Research、Product、Engineering、Delivery 等專業能力與工具整合 |

Profile、Pack 是否重構、Manifest 格式、版本鎖定、三方合併與統一工具介面留待實際使用後評估。M1 先累積重複操作、工具限制與交接失敗的具體案例。
