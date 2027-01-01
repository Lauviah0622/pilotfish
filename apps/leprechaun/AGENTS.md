# Leprechaun 工作指引

從 [專案手冊](docs/README.md) 找到規格。以下路徑和命令以 `apps/leprechaun/` 為起點。

## 接手

詢問進度或下一步時，先執行 `uv run workflow/tasknotes/tasks.py list --all`，讀取進行中的任務及其連結的 Milestone、Feature 和 Journal 主題。若沒有進行中項目，查看待辦及最近的討論。核對目前分支與實際變更。說明進度、決定與理由、未決問題和第一個可執行動作。資訊不一致時指出差異。

若唯讀環境限制 uv 快取，直接讀取 `docs/tasknotes/*.md`，依 frontmatter 的 `status` 與 `tags` 判斷狀態，排除已封存項目。

## 記錄與同步

- 討論告一段落時依 [Journal](workflow/skills/leprechaun-journal/SKILL.md) 記錄新進展。
- 管理任務時先讀 [TaskNotes](workflow/tasknotes/README.md) 和 `workflow/skills/tasknotes-<操作>/SKILL.md`。操作有 list、read、create、update、complete、archive。先查重，寫後讀回。以 App 為筆記根目錄，使用 `[[docs/tasknotes/任務名稱]]`。
- 保存進度或提交前依 [進度同步](workflow/skills/leprechaun-sync-progress/SKILL.md) 更新相關任務。保留既有內容和驗證結果。只讀或規劃時維持原檔。
- 交接時附上摘要、規格、任務與討論連結，提供可直接貼到新 Session 的提示。跨工作區先確認接手者取得相關檔案與版本。
