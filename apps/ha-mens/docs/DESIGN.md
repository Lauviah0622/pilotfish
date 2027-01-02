# 設計論述與決策 · v0.1（歷史）

> v0.2 已將 Method 與 Playbook 深化，現行封裝與設計取捨見 [V0.2-DESIGN.md](V0.2-DESIGN.md)。本檔保留前版理由，不覆蓋現行 BOOTSTRAP 與 SKILL。

本文件保存設計知識，不是每次工作都必讀的 prompt。以 [INTERVIEW.md](INTERVIEW.md) 的使用者經驗與 [source-context-v2.md](source-context-v2.md) 的前置脈絡為基礎；新的訪談優先於舊假說。以下為可被推翻的首版設計，而非實證有效的管理框架。

## 1. Purpose 與 Principles

**最大化有意義的人類參與，最小化非必要的介入，讓共同工作持續深化理解。** 自動化是注意力分配手段，不是唯一價值。人類保有探索、創作、學習、重大選擇；Agent 主動承擔系統性探索、未顯化需求、範圍制衡、規劃、實作、驗證、收尾與證據。

| 核心原則 | 在取捨時做什麼 | 合併的早期候選 |
|---|---|---|
| Meaningful Participation | 減少補償性介入而保留有價值的共同探索；最小化整體人機成本。 | Cognitive Complementarity、Minimize Interruption、Human Experience、Autonomy、Minimize Total Effort |
| Conceptual Integrity | 理解根本關係、以組合與反例檢查、修剪；維持意圖而非僵化設計形式。 | Model the Essence、Earn Simplicity、Design for Evolution、Compose Rather Than Enumerate、Explore Broadly Implement Narrowly、Craftsmanship、Preserve Intent |
| Shared Understanding | 讓理解、設計理由、成果及差異可觀察、可操作、可驗證；對齊深度與風險相稱。 | Externalize Understanding、Make Implicit Explicit、Risk-driven Alignment、Agent-owned Readiness、Observability |
| Learning Through Practice | 設計是假說，透過研究、反例、實踐與回顧修正；讓失敗的教訓更可靠、避免堆指令。 | Refine Through Reality、Evidence-driven Learning、Proactive Grounding、Prior Art as Material、Generative Before Critical |

這四個原則不是四份 Skill。工作時由 BOOTSTRAP 精簡載入，細節由相關方法承載。不要因新增好習慣就新增 Principle；須能說明會改變何種決策。

## 2. 概念模型與協作界面

```mermaid
flowchart LR
  V[Value] --> U[Understanding]
  V --> R[Realization]
  U -->|shared artifacts and authority| R
  R -->|evidence and discoveries| U
  U --> E[Evolution]
  R --> E
  E --> V
```

Value 決定追求什麼；Understanding 形成並修正共享理解；Realization 將理解轉換為成果；Evolution 讓上述皆可被重新設計。不是固定階段，也不映射到四個程式模組。

Collaborate / Delegate / Review 是人機互動關係：探索自由發散，重要委派需有意圖、範圍、驗收與授權，Review 對照實際與預期、回饋理解。可以反覆組合，例如討論中委派一個低成本 prototype，再回來一起選方向。Readiness、Contract、Plan、Decision Log、Architecture Diff、Review Package 都是支援工具，不各自成為一個 Skill。

意圖對齊是「共享足以獨立朝同一方向演進的目標、概念、價值及限制」，不是每個決策一致。可用文字、type signatures、資料流、wireframe、可操作原型與實際程式證據達成。詮釋應區分 confirmed / inferred / proposed，必要才提問，避免假裝知道未表達的意圖。

## 3. 實作選擇：四個 Skills 的理由

| Skill | 責任 | 不負責 |
|---|---|---|
| ha-design | 共同形成更好的理解與設計；領域方法、發散、比較、修剪、外化。 | 自行授權正式實作、無限探索。 |
| ha-investigate | 查明現況、原因、邊界、反例、研究證據。 | 將假說當缺陷、未授權修正。 |
| ha-deliver | 建立交接條件，管理已授權執行，證明與呈現成果。 | 取代使用者的價值決策、自行對外交付。 |
| ha-evolve | 觀察工作方法的摩擦、診斷、改進、評估與重新設計。 | 自行採納全域修改或擴權。 |

為何不是三個或十幾個？design 與 investigate 有明顯不同的成功條件（創造可用方案 vs 證明事實）；deliver 有特殊授權及成果責任；evolve 的研究對象和採納權限不同。四個是首版假說。如果實際觸發混淆或重複載入，應合併或改寫。Domain Knowledge 與 Working Patterns 的區別保留為認知上的組合，不做兩個 registry；設計領域的細節以 reference 讓主 Skill 短而可用。

| 早期候選 | v0.1 去向 |
|---|---|
| model / architect | ha-design + model-and-architecture reference |
| wireframe / prototype | ha-design + experience reference |
| explore / simplify | ha-design 的發散、收斂及範圍檢查；查證時 ha-investigate |
| arena | ha-design 的共同比較標準；獨立候選按風險、能力與成本選擇 |
| interrogate / how / why / research | ha-investigate；設計批判時由 ha-design 選用 |
| readiness / plan | ha-deliver 的交接與執行責任 |
| tdd / verify / review | ha-deliver 的驗證責任；純調查可 ha-investigate |
| reflect / correct / retrospective / eval | ha-evolve 的不同改善尺度 |
| principle leaf / routing / playbook | BOOTSTRAP 加少量必要 reference，不預設專用調度器 |

不必複製 pstack 的模型 slug、固定多 Agent、fresh worker、judge、worktree orchestration。保留意圖入口、原則、組合、實證及修正機制的精神。原始碼研究的範圍及 pinned links 見前置文件；沒有新宣稱完成全部源碼審核或 Token benchmark。

## 4. 工作知識、權限、工具和狀態

Principles、Protocol、Methods、Capabilities、Workspace 是不同責任，不是執行流水線。Method 知道如何做工作；實際 tool availability 和 approval 由 Harness/使用者決定。Policy 與配置暫用原生機制；無 runtime、adapter、registry、model role schema。單 Agent 比較不等於獨立多模型評審；證明不了就說明限制。

重大任務持久化必要設計、Contract、Plan、Decision、Review/Evidence 引用；使用既有 issue、docs 或工作檔即可。設計與執行不必各建一套目錄。若工作紀錄敏感或不可保存，明示 retrieval 限制。資料不主動呈現不代表不重要；先重要差異與待決事項，再按需深入。

### 設計演進與自主權

| 情境 | 預設 |
|---|---|
| 討論中提出新構想 | 可以探索、呈現、建議；不自動寫正式 code。 |
| 低風險局部 bug 已明確要求修復 | 直接重現、修復、驗證，簡短報告；無額外表單。 |
| 重大新功能/核心改變 | 先核准目標、設計約束、scope、計畫摘要及驗收，再正式執行。 |
| 等價或更忠於概念的局部/核心邊界調整 | 在既有授權、可逆性與風險內自行調整，重要變化可追溯。 |
| 根本意圖不成立、超 scope、重大風險或成本 | 先調查與準備選項，暫停受影響部分，必要時重新核准。 |
| 新功能靈感 | 保留建議，不擅自擴大 scope。 |
| Review only | 調查及報告，不自行修復。 |

「核心」不代表所有資料結構永遠不能改，也不是所有核心變更都能自行做。先理解設計理由與要維持的語意，例如紙本紀錄精神、時間歸屬與資訊不確定性，而非盲守名稱。資料遷移或敏感資料傳輸的風險需另行考慮。使用者可在任何時刻調整授權；文字指引不能代替 sandbox/permission。

## 5. 設計理由與未決事項

- **D01** 保留四個原則，減少每次載入與原則索引成本；尚無 token 實測。
- **D02** 用四個意圖導向 Skills、非固定 workflow；以觸發精確度、重複載入、任務品質來檢驗是否需要拆合。
- **D03** BOOTSTRAP 常駐，知識庫按需；避免每個 worker 初始化整套哲學。Bootstrap 本身仍有成本，不保證 Harness 每次遵守。
- **D04** 保留重大 plan 核准、小 bug 快速路徑、契約可簡可繁；測試人類介入與授權誤判。
- **D05** 架構符合性與產品體驗為驗收面向，重要差異與決策優先顯示；底層 evidence 可查。尚無工具自動提取 architecture diff，靠 Agent 證據與必要檢查。
- **D06** 改善使用現有工作方法、另加領域知識與採納控制。先用人工回顧與最小 eval，不建立新 telemetry platform。
- **D07** 使用中文 instructions 與英/中 metadata、暫定 `ha-` 前綴、Markdown portable package，先 project scope 安裝；無全域同步、模型選擇、Leprechaun adapter。

待驗證：自動觸發是否準確、使用者是否滿意對齊、哪些架構演進應進一步限制、核准門檻是否過多、reference 是否有重疊、長任務跨 session 恢復、改善是否真正降低摩擦，以及各種 Harness 資源成本。不要把這份清單當作立即建平台的 backlog。

## 6. 可參照的知識方向

前置文件中 pinned pstack 為原始設計參考；訪談曾討論 DDD 的 Supple Design / Conceptual Contours、發散與收斂、Reflection-in-Action、Risk-driven Architecture、Critical Incident、After Action Review 及 Double-loop Learning。這些在本版用作理解框架，而非宣稱其對個人 Agent workflow 的效果已獲實證；沒有做系統文獻回顧。未來可按實際問題查證來源，再採納有幫助的方法。

Agent Skills 格式與 eval 參考：[Agent Skills](https://agentskills.io/home)、[OpenAI skill evals](https://developers.openai.com/blog/eval-skills)、[Claude Code skills](https://code.claude.com/docs/en/skills)。
