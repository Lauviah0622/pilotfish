# 方法來源與改編說明

以下是 v0.2 實際參考的公開來源（2027-01-02）。不是完整文獻回顧，不宣稱原理論已證實本套件有效。操作內容為依訪談與來源重新編寫的綜合方法，不逐字複製 pstack。前版訪談涉及的其他理論仍保留歷史知識，未全部在本輪重新研究。

## Pstack（固定 commit）
Repository: https://github.com/cursor/plugins/tree/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack
- Feature: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/feature.md — 依賴、工作切片、驗證；移除強制多 agent/arena、指定模型、預設 PR。
- Bug fix: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/bug-fix.md — 重現、假說與原表面驗證；保持調查/實作授權分離。
- Prototype: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/prototype.md — disposable 實驗與觀察；改為最小成本、有權限的媒介選擇。
- Refactoring: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/refactoring.md — 行為基線、減法與等價；必要公開相容性不機械刪除。
- Investigation: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/investigation.md — 唯讀追蹤與回答。
- Multi-phase plan: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/multi-phase-plan.md — 依賴及可驗證單元；不要求每項都有 PR 或性能測試。
- Eval: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/poteto-mode/playbooks/eval.md — 控制、盲評、負向測試及消融；加入 human experience，能力不足時明示未執行。
- Arena: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/arena/SKILL.md — 共通問題、獨立候選、整合、再驗證；降為按風險啟用的方法。
- TDD: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/tdd/SKILL.md — 低成本真實失敗與通過證據。
- Correct: https://github.com/cursor/plugins/blob/aa9d1dfec8a1e0a24e6cd71fb4f85d8ce66e75cb/pstack/skills/correct/SKILL.md — 優先結構性與確定性機制、用舊錯誤證明；比例化及採納授權。
- Architect / Reflect / Interrogate：前輪曾閱讀的補充來源，見原始設計脈絡及訪談，不將其整份移植。

## 外部方法
- [Design Council — Double Diamond](https://www.designcouncil.org.uk/resources/the-double-diamond/) / [Framework for Innovation](https://www.designcouncil.org.uk/resources/framework-for-innovation/)：發散、收斂與小步試驗。轉化至 discovery、design-space、conceptual-design；不做固定瀑布流程。
- [Eric Evans — DDD Reference](https://www.domainlanguage.com/ddd/reference/)：深層建模與 supple design 的觀念。轉化至 conceptual-modeling 的基本關係、組合及責任檢驗。不強制 DDD 戰術 pattern。
- [George Fairbanks — Risk-driven model](https://www.georgefairbanks.com/software-architecture/risk-driven-model/)：按風險挑選設計工作。轉化為 readiness、scope-distillation、architecture；人機授權是本套件的延伸，不是該作者的原框架。
- [Google SRE — Effective Troubleshooting](https://sre.google/sre-book/effective-troubleshooting/)：可檢驗假說及觀察系統行為。用於 hypothesis-testing 和 bug-fix。
- [NASA SE Handbook — Fundamentals](https://www.nasa.gov/reference/2-0-fundamentals-of-systems-engineering/)：區分實現符合需求與驗證使用目的、早期模型實驗。用於 verification；並非正式 NASA 程序。
- [Militello & Hutton (1998), Applied cognitive task analysis](https://pubmed.ncbi.nlm.nih.gov/9819578/)：藉訪談萃取工作判斷。用於 alignment、friction-analysis；本版為輕量改編。
- [Flanagan (1954), Critical Incident Technique, AHRQ summary](https://psnet.ahrq.gov/issue/critical-incident-technique)：從具體事件與可觀察行為取得經驗。用於 retrospective；主觀感受也獨立保存。
- [WHO — After Action Review](https://www.who.int/emergencies/operations/emergency-response-reviews/after-action-review)：共同檢視預期、實際、原因與改善。用於 retrospective；不把回顧當績效打分。
- [Anthropic — Building effective agents](https://www.anthropic.com/research/building-effective-agents)：簡單可組合的 routing、parallelization、orchestration 及 evaluator patterns。用於 comparison、execution、evaluation；不要求複雜 runtime。
- [Agent Skills](https://agentskills.io/home)：按需載入的封裝。四個入口是本套件的暫定設計，不是標準要求。
