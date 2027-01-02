# 工作方法的演進與接手指南

這是 canonical source 的維護知識，不要求每次工作讀取。操作入口是 `ha-evolve`。如果 Agent 只看得到已安裝的 skill copy，先由使用者指向本套件來源；不得自行掃描所有私人專案或將暫時副本誤當 canonical。

## 1. 三個改善尺度

| 尺度 | 觸發 | 行動 |
|---|---|---|
| Adapt | 當下討論卡住、媒介或深度不適合 | 立刻改變回應方式，不修改永久指引。 |
| Improve | 重複或重大失敗、重複指引、工具或檢查不足 | 研究工作紀錄，提出最小修正、精簡、結構性機制或移除規則，評估後採納。 |
| Rethink | 對工作目的、控制方式或整套協作體驗產生疑慮 | 透過訪談與具體事件重新建模、外化、比較、提煉與實踐。 |

單次特殊偏好不是永久規則；重大單次事件可成為候選改善，但需驗證適用範圍。成功經驗也值得研究，不只分析失敗。

## 2. 如何研究摩擦

使用者可能只知道「今天討論很卡」。Agent 先詮釋感受與預期，查閱當次實際紀錄（若可取得），找出具體片段。例如重複重述、Agent 提早進入實作、連續低價值提問、只批判現有設計、不提供可編輯成果、架構意外偏移。區分事實、主觀感受、可能原因與新建議；缺乏紀錄就不能聲稱已分析 transcript。

以少量高價值提問或呈現另一種具體互動來測試假說。例如把純文字的 UI 討論改為同一份低保真 wireframe 的迭代，而不是要求使用者再填一份需求表。使用者享受的長時間共同探索不算非必要摩擦；注意力和學習價值都需保留。

## 3. 改善的優先順序

先調整當前互動；若仍需持久化，先定位問題屬於專案事實、工作方法、工具限制、核心哲學或權限。不要同一條規則寫進所有 Skill。能以 compiler、type、lint、test、script、Git、sandbox、hook 等確定性機制解決的，優先考慮可執行約束，並驗證確實能捕捉原失敗。主觀設計判斷不要偽裝成硬檢查。移除無效指引或合併重複能力與新增一樣重要。

## 4. 改善提案（最小工作紀錄）

```md
# Change proposal <id>
Status: proposed / evaluated / adopted / rejected / reverted
Source version:
Observed incident(s) and evidence:
User expectation / felt friction:
Hypothesis and alternative explanations:
Smallest candidate change (diff / paths):
Scope: local project / shared method / core principle / permission
Expected benefit and failure condition:
Baseline vs candidate eval (including unrelated holdout):
Limitations, resource cost and risks:
Rollback:
Human adoption decision / reference:
```

不強制為每次當下調整建立紀錄。持久變更才需要能追溯的提案。重大方向可先用 `ha-design` 共同探索；此過程本身即是有價值的工作。

## 5. 評估、採納與發布

1. 保留現行版及案例，避免以候選結果重寫原先標準。
2. 有候選寫入授權才建立獨立分支或副本。比較最小變因，未獲授權只提供 diff。
3. 依 [CASES](../evals/CASES.md) 或真實任務進行 forward test、回歸與 holdout。分開客觀證據及使用者主觀評價；不捏造執行結果或以 token/commit 數當單一成功指標。
4. 提供採納或拒絕的建議與未決風險。持久共享/全域修改須人類明確核准，核心原則與授權不得自行放寬。核准候選實驗不等於發布。
5. 採納後更新 canonical 檔案、版本與 [CHANGELOG](../CHANGELOG.md)，保留舊版或 Git commit，記錄決策來源。同步已安裝專案副本需另外有相應授權。避免讓多份 copy 無聲分歧。

本版不建立自動遙測、排程、更新服務或自動合併機制。可先累積少量匿名/必要的真實案例，再決定哪些結構值得抽離。若一條 Skill 指引在不同情境持續失效，允許重寫它甚至移除整個 Skill。

## 6. 新 Session 接手提示

> 這個資料夾是 Human–Agent Collaboration 的 canonical source。先讀 README、DESIGN 和 CHANGELOG，確認版本與目前任務；需要理解我的 Taste 或工作偏好時讀 INTERVIEW，必要時查 source-context-v2。不要每次把全部歷史讀進執行 Context。使用 ha-evolve 根據本次具體摩擦或成功案例研究問題，提出最小可驗證改善；允許挑戰現有概念，不要自動增加 Skills 或自行擴權。若需要修改 active 版本，先提供候選與證據供我採納。
