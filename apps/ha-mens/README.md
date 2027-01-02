# Human–Agent Collaboration v0.2.1

一套以意圖為入口、讓人類保留創造與學習、讓 Agent 承擔可委派工作的個人工作方法。2027-01-02，英文操作知識與中文協作試用版（尚未完成實際 Harness 評估）。

## 先開始使用

選一個低風險既有專案或 scratch repo，先不要全域安裝，也不要移除已有 Skills。`ha-` 是 v0.2 避免名稱碰撞的暫定前綴。這不是 Leprechaun 的程式或 plugin manifest，不需要自製 runtime。

1. 把 `skills/` 內四個 `ha-*` **完整資料夾**（包括 references）複製到專案的 `.agents/skills/`（Codex）或 `.claude/skills/`（Claude Code）。如果同名已存在，先比較版本，不覆蓋。
2. 將 `BOOTSTRAP.md` 的內容合併至該專案既有 `AGENTS.md`（Codex）或 `CLAUDE.md`（Claude Code）。不存在才建立新檔；不要取代既有專案規則。這是每次會用到的精簡共用原則與協作預設。只安裝 Skills 也能顯式呼叫，但不保證平常互動會自動遵循全部共用原則。
3. 把此套件原始資料夾保存在你自己管理的 Git repo 或本地工作知識庫，作為 canonical source。文件與 evals 不需要放進每個專案或每次載入。需要演進時，向 Agent 提供此來源的實際路徑。
4. 開啟新 session，確認工具能列出四個 Skills。自然語言觸發或明確使用 Codex `$ha-design`、Claude Code `/ha-design`（依版本的 Skill UI）。若自動觸發不可靠，先顯式指定並記錄為 eval 發現。

### 手動複製範例（macOS/Linux）

在目標專案根目錄執行；先設定解壓後的絕對路徑。一次選一種 Harness。

```sh
PACK=/absolute/path/to/human-agent-collaboration-v0.2.1
DEST=.agents/skills    # Claude Code 改成 .claude/skills
mkdir -p "$DEST"
for dir in "$PACK"/skills/ha-*; do
  name=$(basename "$dir")
  if [ -e "$DEST/$name" ] || [ -L "$DEST/$name" ]; then
    printf 'Skip existing: %s\n' "$DEST/$name"
  else
    cp -R "$dir" "$DEST/"
  fi
done
```

另外手動合併 BOOTSTRAP，不提供自動修改既有規則的 installer。卸載時僅移除自己確認為本套件的四個目錄與新增的 bootstrap 區塊，不移除原有規則。

可參考 [Agent Skills 格式](https://agentskills.io/home)、[Codex 安裝位置](https://developers.openai.com/api/reference/cli)、[Claude Code Skills](https://code.claude.com/docs/en/skills)。使用最基本的 `name`、`description`、`SKILL.md` 和相對 reference；未使用專用 model、hook、subagent 欄位。格式相容性不等於觸發或行為已驗證。

## 語言配置（v0.2.1）

| 區域 | 語言 |
|---|---|
| BOOTSTRAP、四個 SKILL.md、全部 Methods、Playbooks、補充 references 與工作紀錄模板 | 英文 |
| 使用者討論、提問、方案比較及交付摘要 | 依使用者語言，預設繁體中文 |
| README、docs/、evals/、CHANGELOG | 保留中文文件與原始來源語言；評估用的自然語言 Prompt 保留中文 |

英文是操作知識的 canonical language，不另外維護中文 Skills 副本。專案程式碼、術語、來源及 artifact 語言仍依既有專案慣例或使用者要求。這次只調整語言，不新增方法或改動授權、工作流程、檔案名稱及安裝方式。

v0.2 升級：備份現有四個 Skills，手動替換為本版四個完整目錄，並以本版 BOOTSTRAP 取代先前套件的指引區塊（保留其他專案規則）。無須更換 skill 名稱。開新 session 檢查中文自然語言觸發及中文回覆；可用 evals 的原中文 Prompt 比較兩版。

## 自然語言入口

| 你想做什麼 | 方法 |
|---|---|
| 我覺得這個 model 怪怪的，幫我找更好的抽象。 | ha-design |
| 畫幾個可編輯 wireframe，我想邊看邊調整。 | ha-design |
| 為什麼現在資料會從這裡流過去？有沒有反例？ | ha-investigate |
| 這個 bug 的根因是什麼？先不要改 code。 | ha-investigate |
| 準備一個可以交給你自主開發的計畫，讓我核准。 | ha-deliver |
| 修這個已知的局部 bug，驗證後跟我說結果。 | ha-deliver |
| 最後做出來的架構跟原本的設計差在哪？ | ha-deliver（review only） |
| 今天討論有點卡，幫我一起回顧原因。 | ha-evolve |
| 檢查這些 Skills 有沒有重複或可以變成確定性檢查的地方。 | ha-evolve |

不是固定四階段。設計可呼叫調查，調查可帶回設計，交付可包含驗證與局部實驗。簡單的工作不必顯式選用方法。

## 選擇工作流程
四個入口維持不變。各 SKILL.md 有 playbook 及 method 選擇表；按需讀取，非固定階段。

| Skill | Playbooks |
|---|---|
| ha-design | discovery, conceptual-design, experience-design, prototype, architecture |
| ha-investigate | investigation |
| ha-deliver | feature, bug-fix, refactoring, multi-phase-plan, review |
| ha-evolve | retrospective, correction, evaluation |

v0.1 升級：先保存原套件，核對既有同名 skills，再手動以完整目錄替換自己確認的 v0.1 四個目錄；合併新版 BOOTSTRAP（不要累加兩份）。四個入口需共同安裝。原訪談、DESIGN 與 EVOLUTION 是歷史知識；新操作以 v0.2.1 BOOTSTRAP 與 Skills 為準。docs/SOURCES.md 有參考來源及改編差異，docs/V0.2-DESIGN.md 有新架構，docs/WORKED-EXAMPLE.md 展示合約與驗收的假想實例，evals/WALKTHROUGHS.md 是靜態走查，非實驗結果。

## 套件地圖

- `BOOTSTRAP.md`：共用原則、協作規則及最小路由提示。
- `skills/`：四個可直接安裝的 Agent Skills；14 個 Playbooks、15 個 Methods，以及 3 份補充 reference。
- `docs/INTERVIEW.md`：十一輪訪談的主題、使用者語句、萃取與未決事項（重建紀錄，不是逐字稿）。
- `docs/DESIGN.md`：核心哲學、概念模型、權限邊界、設計理由、被合併的方法及待驗證假說。
- `docs/EVOLUTION.md`：如何進行回顧、研究、評估、修改及採納，讓未來 Agent 接手維護。
- `docs/source-context-v2.md`：原始前置設計文件，完整保留、未改寫。其內容是歷史脈絡，部分假說已被新訪談修正。
- `evals/CASES.md`：實際試用案例、對照方式、評分及記錄模板。
- `CHANGELOG.md`：版本及初始設計決策。

## 第一週試用建議（非強制）

先用三種不同工作：一次你想參與的概念/UI 討論、一次已知小 bug 修復、一次重大功能交接或架構 review。保留少量好/壞的具體片段；有摩擦就啟用 ha-evolve，不必每日填表。先閱讀 `evals/CASES.md` 的對應案例；不必跑全部案例才能使用。

## 已知限制

- 本版本是文字指引與格式封裝，不保證 Agent 服從、不提供硬性 Token 上限、背景任務執行、權限隔離、持久化服務或工作流引擎。
- 沒有讀取或修改你本機 Leprechaun、Ubin 或既有專案；沒有在 Codex/Claude Code 中跑 agent eval。請在真實任務驗證。
- 沒有收錄完整聊天逐字稿；保留此會話的十一輪主要使用者意見與短句、前置文件和決策理由，未使用虛構 transcript。
- v0.2.1 將操作指引改為英文，使用者協作仍以繁體中文為預設；尚未實測語言對 Token、觸發率或成果品質的影響。
- 預設不對外發布或自行採納修改；若需要更強的保障，應由 Harness 的 sandbox、approval policy、hooks、tests 等實際機制提供。
