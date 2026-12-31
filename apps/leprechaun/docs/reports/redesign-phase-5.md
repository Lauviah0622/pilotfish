# Phase 5 · CLI 與方法

依[架構](../dev/redesign-init.md)交付 [init](../../init/) 和 [CLI](../../bin/leprechaun)。五種方法與遷移指南依選項寫入副本。命令列只負責初始化，理解舊資料由後續 AI Session 負責。

首次跑 20 個案例通過。唯讀審查發現測試會依賴使用者尚未初始化，已改用固定資料，另補自訂入口與損壞 YAML 案例。重跑 21 項通過。實際 Pilotfish 副本另見[驗收](../product/acceptance.md)。多檔中斷需檢查重跑，不提供整批回滾。
