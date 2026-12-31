# Phase 4 · Pilotfish 初始化

依[首版驗收](../product/redesign-first-milestone.md)，在現有 Node CLI 增加 init。保留 install/update/check 的用途。初始化只操作目前目錄。互動輸入與規劃、套用分離，CLI 不啟動 AI。

- 原有 leprechaun.yaml 新增 adoption 清單，唯一記錄已選 ID。只增選。保留舊 YAML 原文，遇無法安全追加或辨識的格式顯示衝突。AGENTS.md 追加固定區塊，引導讀取清單。
- docs/leprechaun 下保存選用方法與遷移指示，另有使用者維護的 local.md。既有專案規則優先。CLI 比對結構與受管文字，人和 Agent 判讀自然語言。工具沿用 Pilotfish foundation/tasknotes。同步可讀一般證據，不強制使用任務工具。
- 先讀快照，顯示逐檔差異。全體複查後逐檔再查，拒絕連結及非一般檔。單檔暫存後發布，入口最後寫。多檔無交易保證，失敗時列出進度，保留已寫結果供重跑。假設單人操作，不保證最後檢查與發布間無競寫。
- AI 在後續 Session 依指定範圍核對舊資料，來源定位與目的地構成可重跑依據。保留原件，透過索引交接。遷移不授予結案權。

[任務拆分](../../../../docs/tasknotes/Leprechaun%20Goal%202.md)按 CLI、工作方法與副本驗收進行。

預覽同時呈現本地規則與方法全文。使用者可標示語意衝突返回，確認即表示已檢查相容性。受管內容不符時強制停止。
