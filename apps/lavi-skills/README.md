# Lavi Skills

個人工作方法的原始碼。用 `$worktree` 從本機 main 開新工作區，完成任務後預設驗證並提交。用 `$worktree local` 從目前 checkout 的分支最新提交出發。未提交的修改留在原工作區。若 HEAD 處於 detached 狀態，請用 `from <branch>` 指定分支。

```text
$worktree 修正 Coffee Widget 日期問題
$worktree local 調整 Home 測試
$worktree from develop 調整登入流程
$worktree 研究資料庫架構，先不要修改
```

## 同步到 Codex

在已建置 skills-manager 的 Pilotfish 根目錄執行。先檢查預覽，再部署並比對。更新時若有差異，先用 `diff --verbose` 確認內容，再決定是否加上 `--force`。

```sh
node apps/skills-manager/dist/skills.js apply --source apps --root lavi-skills --target ~/.agents/skills --dry-run
node apps/skills-manager/dist/skills.js apply --source apps --root lavi-skills --target ~/.agents/skills
node apps/skills-manager/dist/skills.js diff --source apps --root lavi-skills --target ~/.agents/skills
```

## 驗收

- AC-01 限定部署 lavi-skills，來源與全域副本一致，Codex 能找到 $worktree。
- AC-02 從本機 main、目前分支或指定分支建立獨立工作區，避開撞名並保留原工作區修改。
- AC-03 缺少指定分支時停止，研究任務遵守唯讀指示，實作任務預設驗證並提交。
