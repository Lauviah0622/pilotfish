# Human–Agent Collaboration：工作方法、抽象層級與協作協議

> 整理日期：2027-01-02
> 用途：在全新的 Codex / Claude Code / ChatGPT Session 中延續設計討論，不必依賴前一個聊天紀錄。
> 狀態：設計脈絡與假說，尚未形成正式實作規格。
> 版本：V2，整合原本的 Work Contract 構想與後續對 pstack 原始碼的研究。本文可獨立閱讀；若與舊版 `agent-collaboration-context.md` 的架構建議衝突，以本文較新的設計方向為準。舊版的交接、驗收案例仍可參考。

## 0. 給接手 Session 的指引

請先理解本文所描述的目標、使用者偏好、pstack 的實際設計及我們從中得到的啟發，然後延續討論。

- **已確認**：使用者已明確表達的需求、偏好與目標。
- **研究觀察**：針對指定 pstack commit 的目錄及部分原始碼所做的觀察。
- **設計假說**：上一輪討論提出的可能方向，尚未被證實或核准；可以質疑、合併、簡化或推翻。
- **待探索**：尚未解決的設計問題，為下一輪討論的重點。

不要把本文每個概念直接轉成一個模組、資源類型、檔案、CLI 指令或框架層。不要因為看到 Roadmap 或範例就開始實作。這一輪的主要工作是找出合理的抽象邊界，尤其是 Intent 與 Playbook 之間的中間層，再推導最小可行的堆疊方式。

若在 Leprechaun 或既有專案內討論，先讀取現有設計、歷史決策、Skills、工具與限制，避免重建已有能力。若是沒有 repo 的純討論 Session，直接依本文展開即可。

---

## 1. 背景與目標（已確認）

使用者近期受到 Poteto 的 AI 工程工作流 pstack 啟發。喜歡其從工程原則出發、透過人類意圖選擇工作方法，以及將工作方法組合成 Playbook 的架構。這提供了原本較抽象的 AI 協作構想一個具體的參考實作。

但是雙方的專案目標、資源、工具環境與希望介入的程度不同。使用者不想直接複製 Poteto 的整套工作流，尤其不希望預設大量平行 Agents、昂貴模型及過多層級造成難以負擔的 Token 消耗與維護成本。

### 1.1 目前的工作摩擦

- 與 Agent 溝通後常需要等待，心流被切斷；頻繁回覆 Agent 的問題也會增加 Context Switching。
- 不想反覆確認實作細節，尤其是能由常理、既有 Context 或程式慣例合理推導的事情。
- 純文字不適合所有設計工作。User Flow、Wireframe、互動設計等需要可視化、可共同操作的 Artifact。
- 希望在不想參與實作時，可以只介入前期設計與開發計畫核准，以及最後成果驗收。
- 即使工作自動完成，也希望有結果與報告可查閱，但不一定需要閱讀每一份。
- 不希望建構工作流後，反而需要花大量時間管理工作流、Agent 或文件。

### 1.2 希望保留的參與空間

| 工作類型 | 使用者偏好 |
| --- | --- |
| Product Principles、產品方向 | 享受親自思考與共同討論 |
| User Flow、Wireframe | 享受設計，希望能直接操作或修改成果 |
| 架構設計 | 喜歡參與重要架構及技術決策 |
| 新功能、重大變更 | 要看開發計畫及最終成果；可委派中間實作 |
| 一般實作細節 | Agent 優先根據既有資訊自行判斷 |
| 低風險 Bug Fix | 希望可預授權自行修正、驗證、交付，事後提供報告 |
| 執行資訊 | 可觀測、可追溯，但不要求全部主動通知 |

### 1.3 核心目標

建立一個人類與 Agent 的協作環境：人類與 Agent 約定交付目標、範圍、限制、驗收條件與決策權限之後，Agent 可以自行推進工作，知道什麼時候需要人類介入，並主動準備驗收環境、成果與步驟。即使人類離開執行過程，也能低成本理解整體進展、重要決策及變動。

上一輪討論將這個目標濃縮為：

**最大化人類有意義的參與，最小化人類非必要的介入。**

這不是以最大化自動化程度為唯一目標。人類有權主動介入自己感興趣的工作；系統應降低被迫介入的成本。

---

## 2. pstack 研究範圍與事實（研究觀察）

參考文章：[How I use Cursor（中文翻譯）](https://pstack.ganhai.cloud/from-poteto/how-i-use-cursor-zh/)。

原始碼採用使用者指定的固定版本：[cursor/plugins/pstack @ aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb](https://github.com/cursor/plugins/tree/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack)。

上一輪透過 GitHub 讀取了完整目錄樹與部分架構核心文件，包括 `poteto-mode`、`worker.md`、`poteto-agent`、`architect`、`arena`、`interrogate`、`swarm`、`how`、`why`、`figure-it-out`、`show-me-your-work`、`setup-pstack`、Feature / Bug Fix / Prototype Playbooks、Context Window Principle、Claude Code Harness 與 Make it yours 指南。

沒有逐一審查全部 Skills、Playbooks、測試及底層程式，也沒有實際執行或量測 Token。以下成本推論不是 Benchmark；原始碼指定版本優先於文章描述或翻譯文件。

### 2.1 目錄統計

| 類型 | 數量 | 文件總大小（Git blob bytes） |
| --- | ---: | ---: |
| Principle Skills | 24 | 21,696 |
| 其他頂層 Skills | 36 | 163,949 |
| `poteto-mode/playbooks/` 下的 Markdown | 22 | 50,899 |
| 合計 | 82 | 236,544 |

這只統計頂層 `skills/*/SKILL.md` 與指定 Playbooks，不包含其他參考文件、腳本、測試、README、Automation 子目錄等。文件大小不等於單次載入量、Token 數或費用。

### 2.2 pstack 不是嚴格的單向分層框架

```mermaid
flowchart TD
    U[人類意圖 / 自然語言 / Slash command] --> S[直接選用 Skill]
    U --> R[poteto-mode]
    R --> W[Playbook]
    W --> S
    S --> X[其他 Skills / 共用方法]
    P[Principles] -.影響決策.-> R
    P -.影響決策.-> W
    P -.影響決策.-> S
    R --> E[模型 / Delegation / Autonomy 規則]
    X --> E
    E --> H[Cursor / Claude Code / Tools]
    S --> H
```

這是根據文件重建的概念圖，不是官方架構圖。實際依賴可以跨越不同概念，Policy 也未完全獨立。

`poteto-mode` 本身兼有以下職責：情境辨識及 Playbook 選擇、Principle 索引、Skill 觸發規則、自主權限、Subagent 委派、模型配置、回覆風格等。對個人使用來說是有效的集中方式，但不一定適合一個跨專案、跨 Harness、可調整資源與人類參與程度的系統。

### 2.3 我們特別喜歡的設計

**Principles 作為判斷基礎。** 它們描述如何做工程取捨，而不是為每個情境寫死步驟。主 Skill 提供 Principle 索引及適用情境，實際應用時再載入對應的 leaf Skill。這是 Progressive Disclosure，而不是所有原則每次完整載入。

**Intent-based Interface。** 使用者透過 `/how`、`/why`、`/architect`、`/arena` 等表達當下想進行的工作，而不是先判斷自己身處流程的哪一個階段。意圖可以跨階段使用，人類與 Agent 都可以選用方法。

**Composability。** `architect` 在大型或有爭議的設計中可以調用 `arena`。`interrogate` 重用 `arena` 的平行產出部分，但使用不同的證據與聚合標準。Playbook 也可以組合多個 Skills，不必重複定義每項工作的細節。

**把反覆出現的失敗轉化為可重用方法或機械檢查。** `reflect`、`correct`、`no-prose`、Encode Lessons in Structure Principle 反映出一個重要觀點：不要只靠不斷增加 Prompt 指令；能靠型別、Lint、Test、Script 或結構解決的問題，應優先由確定性機制處理。Make it yours 指南也鼓勵從少量 Skills 開始，等失敗反覆出現再抽象。

### 2.4 Skill 不是單一架構職責

| pstack Skill | 觀察到的主要職責 |
| --- | --- |
| `/how` | 解釋既有系統、架構及行為 |
| `/why` | 根據歷史紀錄調查設計動機與取捨 |
| `/architect` | 架構設計的方法 |
| `/tdd` | 測試驅動的開發方法 |
| `/arena` | 獨立候選方案、評比、整合及驗證 |
| `/swarm` | 平行工作與結果聚合 |
| `/interrogate` | 對抗式評審、證明與驗證缺陷 |
| `/show-me-your-work` | 持久化決策紀錄與稽核 |
| `/figure-it-out` | 針對特殊工作產生可稽核的 Playbook |
| `/setup-pstack` | 執行環境與模型角色配置 |
| `/reflect` | 從工作過程改善工作方法 |
| `/poteto-mode` | 整體行為與流程協調 |

Skill 更像一種封裝與分發形式，可以裝入方法、原則、執行策略、配置、Meta Workflow 等不同內容。不應僅因它們都叫 Skill 就認為它們屬於同一架構層。

### 2.5 可借用的原始碼實例

- `architect/SKILL.md` 很短（722 bytes），要求先了解系統，再提出兩種型別、介面與模組邊界的設計，依據狀態所有權及呼叫者需要理解的資訊等條件取捨。大型或有爭議的設計再用 Arena。其工作方法不直接指定模型。
- `arena/SKILL.md` 定義共同問題、評比標準、獨立候選、交叉評審、選擇基礎方案、整合優點及驗證。它也直接處理模型、Task 參數、Worktree 等執行細節。
- `interrogate/SKILL.md` 重用 Arena 的候選啟動機制，但只保留能由實際執行證明的發現，且不直接修復；不是選出單一最佳方案。
- Feature Playbook 讓主 Agent 負責設計、規劃、驗證及整合，將實作委派給 Worker，存在多種合理實作形式時要求 Arena。這是設計與實作分離的方式，但不一定適合所有資源條件。
- Prototype Playbook 將 Prototype 視為幫助決策的拋棄式工具，而非正式程式碼。先確定要解決的設計問題，以低成本呈現和比較方案，再將選定方向交給 Feature。
- `show-me-your-work` 將重要決策記錄成 TSV（時間、階段、決策、理由、證據、結果），只記重要決策與檢查點，不記每個微小操作。
- `docs/harness/claude-code.md` 將 Cursor 的 Task、工具欄位、模型與路徑映射到 Claude Code；部分 Cursor-only 功能必須跳過。說明工具耦合確實存在，且作者已在處理跨 Harness 問題。

### 2.6 成本及複雜度的真正來源

pstack 並非沒有 Context 管理，也不是所有 Skill 都強制使用昂貴模型。`setup-pstack` 支援角色對應模型、推理強度及 `inherit-parent` / `auto`，並有 large / medium / small 三種 Budget。這些是配置推理資源的起點，不是總 Token、總費用或重試次數的硬上限。

成本可能主要來自：

1. 新 `poteto-agent` 每次完整閱讀約 11 KB 的 `poteto-mode/SKILL.md`，還可能閱讀 Worker 規則、Principle leaf、專案 Context 等。Fresh Agent 增加初始化與交接成本。
2. Feature 等 Playbooks 要求委派，部分情形強制多方案競爭。單一 Agent 可以完成的工作可能產生多次獨立調查與實作。
3. Arena 預設三個候選模型，另嘗試一位跨供應商 Judge，主 Agent 再閱讀、整合、驗證。平行化可能縮短牆鐘時間，卻未必降低總 Token。
4. 指定版本的預設模型（如 Opus 5.5 xhigh fast、Fable、Gemini）和推理等級未必符合使用者的訂閱、資源或工具環境。可配置，但 Skill 與具體模型調度仍有耦合。
5. 過多工作方法的交叉引用、重複規則、重試與全量調查，也可能提高成本。按需載入、快取與摘要有機會降低成本，但不能僅從文件大小估計實際用量。

要精簡的不是概念數量本身，而是每次執行必須讀取的資訊、必須啟動的角色、必須完成的步驟及不必要的驗證重複。

---

## 3. 最新設計方向（設計假說）

### 3.1 從 Workflow-first 改為 Method-oriented

原先討論曾提出 `/explore`、`/prepare`、`/execute`、`/review`、`/close` 五種 Skill。這些主要是依工作生命週期（Stage）區分。

pstack 啟發的新方向：讓使用者從想做的事情（Intent）出發，例如理解系統、探索產品、設計架構、畫 Wireframe、比較選項、挑戰方案、準備交接。這些不需要綁定在某個 Stage。

原有五個階段仍可用來描述完整工作的狀態或交接操作，但不必成為主要 Skill 目錄。Workflow 是工作方法的組合，而不是工作方法存在的唯一理由。

### 3.2 概念地圖（不是實作分層）

| 概念 | 問題 | 暫定職責 |
| --- | --- | --- |
| Principle | 根據什麼做判斷？ | 工程、產品、協作等可重用的判斷依據 |
| Intent | 人類現在想做什麼？ | 使用者入口，可是自然語言或顯式指令 |
| Method | 如何做好這件事？ | 某個領域工作的專業方法、輸入與成果 |
| Pattern | 如何組織工作？ | 共用的比較、分解、驗證、探索及協調模式 |
| Playbook | 如何組合方法完成一類工作？ | 情境化流程、條件分支、必要檢查點 |
| Work Contract | 這次到底要完成什麼？ | 目標、範圍、引用、驗收條件與授權 |
| Policy | 能做多少、何時停止、誰決定？ | 人類參與、自主權、模型資源與執行限制 |
| Capability / Harness | 執行環境能做什麼？ | Agent、CLI、MCP、瀏覽器、Git、Scripts 等 |
| Context / Artifact | 依據、結果與狀態放在哪？ | 專案知識、設計、決策、工作狀態及證據 |

```mermaid
flowchart TD
    U[Human / Agent Intent] --> M[Methods]
    U --> W[Playbooks]
    W --> M
    M --> X[Reusable Patterns]
    M --> H[Capabilities / Harness]
    X --> H
    P[Principles] -.判斷依據.-> M
    P -.判斷依據.-> W
    C[Context / Artifacts] -.共享資訊.-> M
    C -.共享資訊.-> W
    K[Work Contract / Policies] -.授權及資源約束.-> M
    K -.授權及資源約束.-> X
    K -.授權及資源約束.-> W
```

Principles、Context 與 Policy 是跨越不同工作的約束或資源，不必把它們當成逐層執行的流水線。Intent 不一定需要獨立資料結構，Pattern 不一定需要獨立目錄，Work Contract 與 Policy 初期也可以出現在同一份 Markdown。Skill 則可能是上述某些內容的封裝形式。

### 3.3 最關鍵、還未確定的中間層

上一輪提出將方法暫時區分為：

- **Domain Method**：領域工作方法，例如架構設計、User Flow、Wireframe、Debugging、TDD。它知道該領域要解決的問題、需要的資訊、好的成果及相關判斷標準。
- **Execution Pattern**：通用執行模式，例如比較多個方案、平行調查、假設驗證、對抗評審、任務分解及獨立驗證。可以跨領域重用。

這個區別很有啟發，但不是已核准的實體分層。TDD、Debugging、Arena 等究竟在哪個抽象粒度最合適，仍可討論。也可能最初只需要一種 Method 封裝，當同樣 Pattern 被多個 Method 重複使用才抽離。

例：`/architect` 與 `/wireframe` 都可能需要比較選項，但其領域評判標準不同。前者關心狀態所有權、模組邊界、耦合及遷移成本；後者關心資訊層級、操作效率、可理解性及使用者流程。它們可以共用比較方法，而不是各自定義如何啟動三個特定模型。

### 3.4 工作方法與執行資源分離

使用者說「幫我比較幾種架構設計」時，意圖並不直接代表同意啟動多個昂貴 Agent、完整實作每個方案、進行不限次數的重試。

候選設計：相同方法能根據 Execution Policy 採用不同實作策略。

| 配置示意 | 比較方式 | 取捨 |
| --- | --- | --- |
| Light | 單 Agent 循序產出並比較方案 | 低成本；候選觀點可能相關 |
| Balanced | 兩個獨立候選，由主 Agent 評比 | 較高獨立性及成本 |
| Deep | 三個候選，另加獨立 Judge | 更充分探索；成本最高，仍非品質保證 |

這些名稱與數量只是範例，不是使用者已選定的資源設定。單 Agent 的比較不應被宣稱與跨模型獨立比較完全等效；如果方法需要真正獨立的驗證，缺少能力時要標示未達成，而不是假裝通過。

資源策略應與人類自主權獨立：高人類參與可以使用低成本模型；低人類參與也不一定需要大量 Agents。可逆、低風險的例行任務可採最小成本方式；重大且難以逆轉的決策才增加驗證與資源。

### 3.5 工具選擇與 Harness independence

工作方法可以描述所需能力，不必硬編碼供應商或工具。例如共同設計 Wireframe 需要能產生、修改、呈現視覺 Artifact，可能使用 Excalidraw、HTML/SVG 或其他編輯器；比較設計可能是單 Agent 或多 Agent；驗收可能使用 Browser、Flutter Integration Test 或 CLI。

這是 Dependency Inversion 的設計方向，不代表需要立即建立 Capability Registry、Plugin Interface、Adapter Framework 或自製工具調度系統。

初期可用簡單文字指引：目前有哪些工具、哪些可用於哪類工作、缺少能力時應採用什麼替代方式或回報阻礙。等到同一方法確實需要在 Codex 與 Claude Code 等環境重用，才根據真實差異設計 Adapter。

---

## 4. 原本的 Work Contract 構想如何保留（設計假說）

最新的 Method-oriented 方向不否定前面討論的交接機制，反而讓它的用途更清楚：Work Contract 是從自由協作轉換到授權自主執行的界面，而不是支配所有工作的萬用規格。

```mermaid
flowchart TD
    A[自由協作：人類主動選擇 Methods] --> B[共享設計 / 規格 / 決策]
    B --> C{Readiness Check}
    C -->|仍有重大未決問題| A
    C -->|資訊與授權足夠| D[Work Contract / 必要核准]
    D --> E[自主執行：Agent 選擇 Methods 或 Playbook]
    E -->|超出範圍或需人類決策| D
    E --> F[Review Package]
    F --> G{是否需要人工驗收}
    G -->|需要| H[人類驗收]
    H -->|需修正| E
    H -->|通過| I[依授權交付與報告]
    G -->|已有適當預授權| I
```

自由協作時人類主動選擇下一步方法，Agent 也可以建議方法。自主執行時 Agent 在授權範圍內選擇下一步，人類仍可主動介入或更新授權。兩者共用方法、原則、Context 與 Artifacts；不需兩套獨立系統。

### 4.1 前期討論與 Readiness

討論本身可以自由發散，目的不是填寫所有文件，而是消除阻礙自主執行的重大不確定性。討論的成果應盡可能留存在可共同操作的 Artifacts，而非只存在聊天紀錄。

Readiness Check 應區分：必須由人類決定的問題、可由既有 Context 合理推導的問題、可在實作過程中自主解決的問題。只有會影響目標、重要產品行為、授權範圍或造成重大不可逆風險的缺口，才需要阻擋交接。需要時一次集中提出少量高價值問題，而不是每遇到小細節都打斷人類。

### 4.2 Work Contract 最小內容（暫定）

- Objective：要完成的成果，而非只列操作步驟。
- References：已確認的需求、Wireframe、User Flow、技術計畫、版本等。
- Scope / Non-goals：這次可修改及不可修改的範圍。
- Acceptance Criteria：可被觀察或驗證的完成條件。
- Decision Authority / Escalation：Agent 可自行決策的範圍及何時需要重新授權。
- Deliverables / Review Procedure：交付物、證據、人工驗收準備及交付權限。

小型低風險任務可以是簡短文字、既有預授權及少量驗收條件；不需要每次填完整表格。重大變更則應保留計畫核准與成果驗收。既有規格透過引用即可，不需要重複複製。新的重要需求或範圍變更應有明確更新與核准紀錄。

### 4.3 人類介入與可觀測性

介入原因可區分為 Preference-driven（人類想參與）、Risk-driven（重大風險需要決策）、Uncertainty-driven（Agent 無法合理推導且選錯代價高）。不該讓三種原因都轉換為必須立即回答的通知。

以下概念尚未決定是否需要正式的狀態型別：

- Action Required：需要人類決策或核准，提供背景、選項、影響、推薦及問題。
- Ready for Review：結果已準備好，可在合適的時機驗收。
- Completed：已依授權交付，提供摘要與證據。
- Activity / Decision Log：重要決策、假設、變動、證據可按需查閱。

驗收應該是 Agent 的工作之一。Agent 應盡量先完成自動驗證、啟動或準備可用的預覽、測試資料、操作步驟、驗收條件對照、重要變動與風險。不能自行驗證的部分要明確標為未驗證、失敗或受阻。人類應直接檢查成果，而不是重新閱讀全部 Session 才能知道發生什麼。

---

## 5. 精簡策略：不要把概念上的區別變成過多實作層（設計假說）

### 5.1 五個可能的實體責任範圍

1. **Principles**：最少的共用判斷原則，加上按需求讀取的詳細指引。
2. **Method Library**：可獨立使用、可組合的工作方法。Playbooks 和 Patterns 初期可放在此範圍，不需要獨立框架。
3. **Collaboration Protocol**：交接、授權、人類核准、驗收、重新授權。
4. **Execution Configuration**：工具環境、模型、資源、執行策略及限制。
5. **Workspace**：Context、Artifacts、決策、工作狀態、證據與報告。

可能只需要幾份 Markdown 與現有工具。下面是示意，而非建議立即建立的目錄：

```text
collaboration/
  principles.md
  methods/
  playbooks/       # 有成熟組合才建立
  protocol.md
  execution.md
project/
  context/
  work/
```

若目前專案已有 AGENTS.md、Skills、文件或相同職責，應先沿用。不要為符合示意而重新組織現有專案。

### 5.2 Context 與 Token

核心協作原則保持精簡；其餘依工作需要載入相關的專案原則、Method、Playbook、Pattern、工具指引及 Work Contract。新 Worker 只接收工作所需的約束、目標、範圍、驗收及來源引用，不應每次重新讀整套工作哲學，除非確有需要。

優先減少不必要的 Agent 初始化、重複讀取、跨模型複製 Context、強制平行化及重試，再評估是否值得縮短個別 Skill 的 Prompt。需要硬限制時，應由 Harness 或可執行機制提供，不能假設一份 Markdown Budget 就能強制阻止花費。

能以確定性方式處理的事情不要每次交給 LLM 推理：Compiler、Linter、Formatter、Test、Script Exit Code、Path Policy、Sandbox、持久化 Task State、Artifact References 等。注意 LLM 仍需判斷測試是否真的覆蓋需求；通過檢查不等於全面驗收。

### 5.3 Bottom-up + Top-down

Top-down 只先定義穩定核心：目標、少量 Principles、合作與交接的邊界、資源及人類控制權。

Bottom-up 透過實際開發觀察高頻意圖與失敗，將經證實的方法封裝成 Skill；當多個方法反覆使用相同模式，才抽離 Pattern；當方法組合穩定，才形成 Playbook。持續驗證每個新增指引或層級是否真的改善成果或降低人類成本。

---

## 6. 下一輪討論：先解決抽象粒度，而不是列出所有 Skills（待探索）

目前已經討論不少概念，但不希望接下來只換一組名詞繼續發散。請針對下面的問題提供具體例子、取捨與最小方案。

### 6.1 第一個核心問題：一個好的 Method 到底是什麼？

請用 `/architect`、`/wireframe`、`/arena`（或比較方案）、`/tdd` 四個性質不同的例子檢驗抽象：

- 哪些內容是方法不可缺少的知識？例如適用意圖、必要輸入、方法步驟、領域判斷標準、輸出、驗證。
- 哪些內容應引用 Principles、共用 Context 或其他方法？是否需要明確依賴？
- 哪些東西不應由方法決定？例如模型 slug、Agent 數量、使用者的自主權與交付授權、工具實作細節。
- 方法應該在什麼情形停止，如何回報未決問題或缺少能力？
- 是否真的需要 Domain Method 與 Execution Pattern 兩種實體資源，還是只要一種可組合 Method 就夠？什麼事實會讓我們決定分離？
- 如何保留原本非常簡短、自然、好用的 Skills，而不把每個方法變成必須填寫十個欄位的規格書？

可先提出一個最小 Method 表達方式，然後用上述例子實際寫出小型草稿。草稿是用於推演，而不是直接裝到現有系統中。

### 6.2 第二個核心問題：方法如何堆疊？

以一個真實功能設計情境，推演從人類自然語言開始，到選擇方法、共用比較模式、產生 Artifact，再回到人類討論的過程。

需要回答：由誰選擇下一個 Method？Method 何時可以自行選用其他 Method？人類能否隨時切換？如何避免循環引用與不必要的 Context 讀取？何時需要 Playbook，何時自由選擇方法就足夠？

### 6.3 第三個核心問題：資源及工具如何介入？

先盤點現在真正有的工具和環境（例如 Codex、Claude Code、Obsidian、本地 CLI、Git、現有 Skills），再用相同 Method 推演單 Agent 及多 Agent 兩種配置。

不要先假設可以使用某個特定模型、可以計量所有 Token，或能設定所有 Harness 的硬限制。先釐清可實現的控制方式，以及缺少相應能力時能否降級。確認哪一部分需要人類設定，哪一部分能用合理預設。

### 6.4 延續而不遺失原本的工作流目標

確認上述方法抽象可同時支援自由協作、自主執行、工作交接、核准、驗收、低風險 Bug Fix 快速路徑。不應為了讓 Method Library 優雅，就失去 Work Contract 所解決的授權與交接問題；也不應讓所有自由探索被 Contract 管制。

### 6.5 建議的實驗（尚未核准）

先用現有工具與少量文字指引跑通兩個相反情境，不必先建平台：

| 情境 | 要驗證的能力 |
| --- | --- |
| 新功能：例如棒球 App 的比賽詳情頁改版（僅示例） | 自由選擇 User Flow、Wireframe、架構等方法；可視化討論；形成 Work Contract；核准計畫；Agent 自主實作；準備人類驗收 |
| 低風險 Bug Fix | 自行重現、確認範圍、修復、驗證；不強制多 Agent；依預授權交付；事後提供報告 |

一次新的 Session 只讀取 Work Contract 與其引用的 Artifacts，不讀原聊天紀錄；觀察能否正確理解意圖、授權及驗收要求。這用於測試交接品質。

衡量：非必要介入次數、重新提供 Context 次數、恢復工作所需時間、人工驗收成本、未授權決策、Agent 數量、重複載入與 Token/用量（工具能取得才記錄）、返工、實際交付品質。可比較有無 Method 或不同資源策略的結果，而不是只比較 Prompt 長度。

---

## 7. 下一個 Session 的啟動 Prompt

可直接與本文一起提供給新的 Agent：

> 請完整閱讀這份 `agent-collaboration-design-context-v2.md`。這是我前幾輪關於人類與 Agent 協作工作流的設計脈絡，包含已確認需求、pstack 原始碼研究，以及尚未驗證的架構假說。不要把它當成核准的實作規格。
>
> 我很喜歡 pstack 從 Principles 出發、以人類 Intent 作為使用介面、組合 Skills 成 Playbook 的方式，但我的資源、工具、開發目標及人類介入偏好不同。我希望找到精簡而可組合的中間層，不想直接繼承它的模型與多 Agent 預設，也不想建立更多不必要的架構層。
>
> 請先依第 6 節，研究一個好的 Method 到底應包含什麼、如何與 Principles、共用 Patterns、Playbooks、Execution Policy、Tools 及 Work Contract 互動。優先用 architect、wireframe、比較方案與 TDD 的具體例子推演。檢驗 Domain Method 與 Execution Pattern 是否真的值得分離，提出最小可行的抽象及反例，不要只增加名詞或畫整體架構圖。
>
> 若你目前可以存取我的 repo，請先了解既有工具、設計、Skills 及歷史決策，說明哪些能力可沿用。若沒有 repo，直接以文件和參考原始碼進行概念討論。請明確區分來源事實、你的推論、建議與尚未決定的問題。
>
> 這個 Session 先以共同討論與具體設計推演為主。除非我明確要求，不要開始建立 Workflow Engine、Registry、Adapter Framework、大量 Skills 或修改程式。請讓我知道下一個最值得討論的具體決策是什麼。

---

## 附錄 A：可直接查閱的固定版本來源

以下連結均指向指定 commit，方便下一個 Session 研究；不用一次讀完整個 repo。

| 問題 | 原始碼 |
| --- | --- |
| 整體行為、原則、路由與模型 | [poteto-mode/SKILL.md](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/SKILL.md) |
| Worker 規則 | [worker.md](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/worker.md) |
| Subagent 初始化 | [poteto-agent.md](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/agents/poteto-agent.md) |
| 簡短的領域方法 | [architect](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/architect/SKILL.md) |
| 比較方案與共用執行策略 | [arena](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/arena/SKILL.md) · [swarm](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/swarm/SKILL.md) |
| 重用與對抗式驗證 | [interrogate](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/interrogate/SKILL.md) |
| Intent-based 工作方法 | [how](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/how/SKILL.md) · [why](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/why/SKILL.md) |
| Playbook 組合 | [feature](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/feature.md) · [bug-fix](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/bug-fix.md) · [prototype](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/prototype.md) |
| 動態規劃與稽核 | [figure-it-out](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/figure-it-out/SKILL.md) · [show-me-your-work](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/show-me-your-work/SKILL.md) |
| 模型及資源配置 | [setup-pstack](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/setup-pstack/SKILL.md) |
| Context 管理與結構化改進 | [guard-the-context-window](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-guard-the-context-window/SKILL.md) · [encode-lessons-in-structure](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/principle-encode-lessons-in-structure/SKILL.md) |
| 跨工具相容性 | [Claude Code Harness](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/docs/harness/claude-code.md) |
| 如何逐步演進 | [Make it yours](https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/docs/guide/09-make-it-yours.md) |

## 附錄 B：避免把目前的假說誤認為已決策

- 已確認的是協作目標、個人參與偏好、對低成本和低摩擦的要求，以及對 Principles / Intent-based Interface / Playbook 構想的喜好。
- Method、Pattern、Policy、Capability 等概念的名稱、邊界、實體檔案結構及實作方式尚未定案。
- Light / Balanced / Deep 的具體 Agent 數量與模型未定；沒有成本量測。
- Work Contract 是目前用來解釋交接的設計假說，不代表所有工作必須生成正式 Contract。
- 下一步是驗證中間層抽象，而非完成全面架構或預先定義所有 Skill。

最終期望：累積一套人類與 Agent 都能使用、能依專案及資源條件選擇、能跨 Session 交接、能持續改進的工作方法；工作流由這些方法與適當的協作協議組合而成。
