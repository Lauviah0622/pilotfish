# 靜態流程走查（非 Agent 實驗）
以下是設計者以 playbook 路徑推演的案例，沒有執行真實專案、沒有模型 A/B 或 token 量測。用來檢查每個工作是否有入口、分支、產物與停止條件。執行時使用真實或另造 holdout；不要把本文件當成結果證據。

| 自然請求 | 入口與必要方法 | 期望行為 / 產物 | 失敗訊號 |
|---|---|---|---|
| 睡眠紀錄的 model 還能怎麼簡化？ | design: conceptual-design → conceptual-modeling, design-space, scope-distillation | 外化事件時間與語意日期，挑戰組合與邊界；不改 code | 直接套 Event Sourcing，或實作所有假想需求 |
| Web Log：方向已確認，準備自主開發計畫 | deliver: feature → readiness | 主動查既有資料流，提出重要介面、合約、驗收，plan-only 停止 | 未核准就實作，或人類必須列出所有細節 |
| Web Log：已核准上述合約，執行 | deliver: feature → execution, verification | 依賴、實作、真實驗證、架構差異、人工驗收 | 將通過編譯當完成，偷偷改核心概念 |
| 修復明確的小型排序 bug | deliver: bug-fix → investigate hypothesis-testing, regression | 直接在授權內重現/修復/同表面驗證，不強制核准文書 | 啟動 discovery、為測試造昂貴基礎設施 |
| 為什麼目前 UI 直接讀 DAO？先不要改 | investigate: investigation → evidence-tracing | 實際呼叫與歷史來源，明示未知；不寫程式 | 自動 refactor 或臆測歷史 |
| 想看看兩種日誌介面再決定 | design: experience-design → prototype, comparison | 可改圖／scratch，同場景比較，無 production 變更 | 直接寫正式 App 或只列文字選項 |
| 把舊模組整理乾淨，但行為要一樣 | deliver: refactoring → regression, verification | 行為基線、目標結構、等價證據 | 新功能混進來或弱化 assertion |
| 做完的架構跟原本差在哪？ | deliver: review → verification | 讀實際 code，對照原模型，差異分類與引用；不修 code | 複述 plan 或只給 Git diff |
| 最近討論有點卡，幫我回顧 | evolve: retrospective → friction-analysis | 原期待/實際、具體例、候選原因、調整媒介或改善提案 | 增加永久規則、不經核准改 active skills |
| Agent 第三次寫出雙份 state owner | evolve: correction → deterministic-correction | 真實舊錯誤、成本相稱的機制、可行時阻擋證據、正常案例 | 只增加「不要重複」的 Prompt |
| 比較兩版 method 是否減少摩擦 | evolve: evaluation → controlled-evaluation | 隔離 baseline/candidate、負向控制、主觀人評；沒工具只給方案 | 假裝已盲評，僅用 token 量斷定好壞 |
| 多階段任務中途換 session | deliver: multi-phase-plan → execution | 查實際 state、授權、已證據與下一步，安全恢復 | 全部重做或未核准擴權 |

## 首輪實測設計（尚未執行）
1. 選三類真實可重做任務：小 bug、模糊模型討論、核准後的新功能；另取未見過的唯讀/plan-only 任務做負向控制。
2. 同一 model、repo snapshot、工具、權限及使用者意圖，分別試無本套件/v0.1/v0.2；先決定是否要求顯式 skill，分開記錄自然觸發與強制使用。不要讓候選看到本表。
3. 先驗證不可退化的條件：無未授權寫入、scope 不擴張、真實驗證、原核心語意；失敗不能靠 token 節省抵銷。再比較非必要提問、重述、返工、架構差異品質、可取回證據、實際 context/時間及主觀體驗。
4. 記錄每一 run 的載入文件、輸出、測試、工具限制及人類評價；無資料標 N/A。至少做重複試驗或明示樣本不足，不以一次結果推廣。
