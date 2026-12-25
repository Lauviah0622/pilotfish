# Worktree 驗收

- AC-01 通過。skill-creator 的 quick_validate.py 通過。skills-manager 預覽只列出 lavi-skills，部署後 diff 顯示 synced。Codex CLI 0.180.0 的 app-server skills/list 在 /private/tmp 找到全域 worktree。
- AC-02 通過。暫存 Git repo 在 develop 留下未提交的修改，預先建立 codex/test 和同層的 demo repo-test-2。執行 create.sh test 和 create.sh test develop，分別得到 codex/test-3 和 codex/test-4。檔案內容符合 main 和 develop，原分支及修改保留。另在 plan/m1-mvp 上測試預設、--current 和明確指定 local，分別從 main、plan/m1-mvp 和 local 建立，原檔案修改保留。Detached HEAD 下使用 --current 會停止。
- AC-03 部分通過。create.sh x missing 回傳錯誤並指出缺少本機分支。唯讀研究及實作後自動提交已寫入 SKILL.md，待實際對話驗證。
