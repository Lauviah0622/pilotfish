# Pilotfish

Intentional, context-first tools for human-led AI collaboration.

Pilotfish 讓你在程式碼、筆記與 GitHub Issues 中提出要求，讓討論與成果留在原本的脈絡裡。除了編輯器插件與 agent skills，Pilotfish 也提供可安裝到 repo 的開發工作流程，以及處理已核准 Issue 的本機 worker。

## Motivation

長期使用 AI 工作時，困難往往出現在每次任務之間：背景需要重講、決策散落在聊天紀錄，先前的修正也未必能帶進下一輪。單次 prompt 可以啟動工作，但專案脈絡、工作方法與決策歷史，需要有能持續維護的位置。

Pilotfish 的出發點是：**建立在 LLM 之上的工具，也需要以協作為核心的抽象。** 人與 AI 要能指向同一份文件、理解局部要求、留下可檢查的成果，並在理解有落差時繼續修正。

因此，Pilotfish 把程式碼與筆記當作共同工作空間。你在相關位置寫下意圖，將檔案與行號交給 agent；agent 依協定處理並回寫結果，讓要求、修改與討論保留在原本的脈絡裡。人負責方向與判斷，工具協助連接每一輪工作。

完整論述見 [LLM 的協作抽象](docs/why-we-need-new-abstraction-view-in-llm.md)。

## Core Concepts


Pilotfish 希望建立一個由人主導、能累積共同理解的 AI 工作環境。以下概念涵蓋文件內協作、編輯器入口、skills 管理、開發工作流程與 Issue 調查。

- **Shared workspace — 共享脈絡。** 程式碼、筆記與設計文件提供可引用、可更新的工作位置。引用時保留相關範圍，也區分已確定的決策與暫時想法。
- **Working agreement — 協作約定。** 透過明確的要求與回覆格式，讓雙方知道目前是在提問、討論還是要求修改，以及工作是否完成、仍在進行或遇到阻礙。
- **Skills — 可重用的方法。** 將定位、處理與回寫等工作方式整理成 agent 可讀取的程序，讓同類任務有一致的處理依據。
- **Action boundary — 行動邊界。** 編輯器協助建立要求與複製引用，agent 使用工具執行任務；任務範圍、檢查方式與需要人決定的事項應清楚表達。
- **Artifact lifecycle — 成果延續。** 修改、答案與決策留在文件中，形成「討論 → 決定 → 記錄 → 重用 → 修正」的循環，供下一輪協作引用。
- **Calibrated memory — 可校正的默契。** 長期偏好應是能修正的預設，並服從當下明確要求。這仍是設計方向，尚未形成專門的 memory calibration 功能。

## Example Workflow

以下範例假設已安裝對應插件，且 agent 能讀寫同一份專案或 vault，並載入相應 skill。插件目前協助產生與複製引用，仍需由你把要求貼到 agent。

### VS Code：在程式碼旁提出修改

1. 在要修改的程式碼旁執行 `PilotFish: Insert Agent Block`，寫入具體要求。例如：

   ```ts
   /* @agent:action:do
    * 將 fetchUser 改名為 getUser，更新所有呼叫並執行相關測試。
    */
   ```

2. 將 `pilotfish-vscode.copyPathPrefix` 設為 `$collab `（含結尾空白）。游標留在該 block 內，執行 `PilotFish: Copy agent instuction`，複製檔案與 action 行號，例如 `$collab src/user.ts:24`。
3. 將引用貼給 agent。agent 依 source 協定定位要求、修改程式並驗證，再於原 block 加入 `@agent:reply:done`，說明完成事項與驗證結果。
4. 在編輯器檢視 diff 與回覆，必要時補充下一輪要求。若只是想詢問或討論，可使用 `ask` 或 `discuss`。

### Obsidian：在設計筆記中展開討論

1. 在筆記相關段落建立以下 callout，寫明要討論的範圍：

   ```md
   > [!Comment] For Agent
   > 請比較這兩個資料同步方案的取捨，先給建議，保留尚未確定的假設。
   ```

2. 目前插件的 `Insert for agent block` 會插入 `[!Question]`，需手動改為上述 `[!Comment]`。將游標放在要求所在行，執行 `Make one line collab prompt`，複製如 `$collab notes/sync-design.md:18` 的引用。
3. 將引用貼給 agent，並明確要求依 `markdown-comment-protocol` 處理該段。共同 `collab` router 尚未接通，不能只依賴預設 prefix 自動選擇 Markdown 協定。
4. Agent 在附近新增 `For User` callout，先標記 `Pending...`，再原位更新為建議與取捨。原始要求保留，你可以在同一份筆記繼續修正，確認後再要求整理進正文。

## Components

`apps/` 收錄編輯器插件、agent skills、開發工作流程與 Issue 調查工具。

| 元件 | 責任 |
| --- | --- |
| [Leprechaun](apps/leprechaun/README.md) | 在目標 repo 安裝 agent workflows、skills 與可選的 packs，讓 agent 依 `leprechaun.yaml` 找到開發、修 bug 與驗收所需的工作流程。 |
| [Scarab](apps/scarab/README.md) | 在本機輪詢 GitHub Issues，逐筆交給 Codex 以唯讀模式調查，將建議貼回原 Issue 並更新狀態標籤。 |
| [VS Code extension](apps/vscode/) | 插入協作 block、補全 source action，並複製檔案與行號引用。 |
| [Obsidian plugin](apps/obsidian-pilotfish-plugin/) | 在筆記插入 callout、複製游標位置引用，提供 prefix 與 skill 路徑設定。 |
| [Editor skills](apps/editor-skills/) | 定義 source comment 中的 `collab` 協定，包含 `do / ask / discuss` 與回覆生命週期。 |
| [Obsidian skills](apps/obsidian-skills/) | 提供 Markdown 協作與格式規則，並收錄 Obsidian 相關 skills。 |
| [Skills manager](apps/skills-manager/) | 以單一來源目錄管理 skills，提供初始化、盤點、差異比較、部署與 archive import。 |

- 想讓 agent 在既有 repo 裡依共同的流程開發與驗收，可以從 [Leprechaun 安裝說明](apps/leprechaun/INSTALL.md) 開始。
- 想讓 Codex 調查 GitHub Issues，可以依 [Scarab 啟動說明](apps/scarab/README.md#run-locally) 啟動 worker，並用 `agent:approved` 標記允許處理的 Issue。

## Current Status

Leprechaun 已提供 `install`、`update` 與 `check` 指令，安裝時預設啟用內建 workflows 與 skills，packs 由使用者選擇。安裝流程有 E2E 測試專案，版本鎖定與 Claude Code Stop hook 仍列為待辦。 [Leprechaun 文件](apps/leprechaun/README.md)

Scarab 已提供定時輪詢與本機 `POST /poll` 手動觸發，兩者共用同一個佇列。專案驗證紀錄包含真實 Codex 調查，GitHub 留言、標籤更新與多筆合格 Issue 的完整處理流程仍待在測試 repo 驗證。 [Scarab 驗證紀錄](apps/scarab/acceptance.md#實作驗證紀錄)

下表保留 2026-11-25 對照 roadmap 的編輯器與 skills 工具實作盤點。當時未重新驗證編輯器操作、agent E2E 或乾淨環境安裝。 [Roadmap](docs/roadmap.md)

| 範圍 | 目前狀態 |
| --- | --- |
| 編輯器基本操作 | VS Code 已有 block 插入、source action 補全、定位與引用複製；Obsidian 已有 callout 插入、游標行號複製與 build／package／deploy 腳本。 |
| 協作協定 | Source 與 Markdown 各有 skill 與 agent 測試程式；共同 `collab` router、Markdown block 定位與兩端模板一致性尚未完成。 |
| Skills 管理 | 已有 `init / doctor / diff / apply / import`、dry-run、覆寫保護、路徑排除與寫入限制，以及 `--source / --target` 指定部署範圍。 |
| 打包與安裝 | Skills-manager 已採暫存目錄驗證後替換 skill root；舊 `scripts/install.js` 仍採合併複製。統一 skill builder 與 artifact 安裝流程尚未完成，Obsidian Apply 所需的 skill assets 也尚未接通。 |
| 後續能力 | 共用 `packages/editor-core`、完成 block 清理、檔案引用補全與穩定 task ID 的 TODO 協作仍待實作；memory calibration 暫緩。 |

編輯器與 skills 工具的 roadmap 先安排共用 editor core 與完整協作流程，再統一 skills 打包與安裝，接著補齊日常編輯操作與 TODO 協作，最後以乾淨安裝和小規模試用驗證整體體驗。
