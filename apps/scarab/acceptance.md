# Scarab scaffold acceptance report

- **Scaffold specification** · [Scarab README](README.md)
- **Verified implementation** · Working tree based on `0db96b7`
- **Verification date** · 2026-12-08
- **Environment** · Node.js 22.15.0 and npm 10.9.2


## Polling 規格

Scarab 定時檢查一個指定的 GitHub repo。符合條件的 Issue 由 Codex 逐筆調查，建議會貼回對應的 GitHub Issue。

- **設定。** 目標 repo 以 `owner/repo` 格式寫死在獨立的程式變數。調查 prompt 也放在獨立的程式變數。
- **觸發與排程。** Scarab 啟動時立即將第一個 attempt 加入 queue，之後每 30 秒加入一個。本機 HTTP API 每次呼叫也加入一個。定時和手動觸發共用 queue，依入列順序逐個執行。前一個 attempt 結束後，下一個才開始搜尋 GitHub。
- **手動 API。** Attempt 成功入列後，立即回覆已受理。GitHub 查詢及 Codex 執行結果都在後續處理。
- **搜尋與選取。** 每個 attempt 開始時搜尋目標 repo，從仍開啟、具有 `agent:approved` 且沒有 `agent:running` 或 `agent:replied` 的 Issue 中，選取建立時間最早的一筆。沒有符合條件的 Issue 時，該次 attempt 結束。其餘 Issue 留待後續 attempt 重新搜尋。
- **調查與回覆。** 選取後先加上 `agent:running`，再用 Codex CLI 建立一個新 session。Session 名稱可由 Issue 編號辨識，並傳入設定的 prompt 和 Issue 編號、標題、內文。將 Codex 建議貼成對應 GitHub Issue 的留言，成功後加上 `agent:replied` 並移除 `agent:running`，該次 attempt 才完成。
- **失敗。** 任一步驟回報失敗時，該次 attempt 直接結束，queue 繼續執行下一個已入列的 attempt。若已加上 `agent:running`，保留該 label。後續 attempt 依 GitHub 當下的狀態重新搜尋與篩選。

## Polling 驗收條件

各項驗證結果見下方「實作驗證紀錄」。文件開頭的版本、日期和環境是先前 scaffold 的驗收紀錄。

| ID | 驗收條件 | 驗證方式 |
| --- | --- | --- |
| AC-03 | 目標 GitHub repo 以 `owner/repo` 格式寫死在獨立的程式變數。定時和手動觸發的查詢使用同一個值。 | 只修改 repo 變數，分別觸發定時和手動查詢，確認兩次都指向新的 repo。 |
| AC-04 | 啟動時立即入列一個 attempt，之後每 30 秒入列一個。定時和手動觸發共用 queue，依入列順序執行。前一個 attempt 結束後，下一個 attempt 才開始搜尋。成功的 attempt 要等 GitHub 留言和狀態更新完成才算結束。 | 以可控制的時鐘啟動 Scarab，在第 15 秒呼叫 HTTP API，第 30 秒再觸發定時入列。讓第一個 attempt 停在留言完成、狀態尚未更新的階段，確認後兩個已入列，且沒有發起下一次搜尋。完成狀態更新後，確認後兩個 attempt 依序各自開始搜尋。 |
| AC-05 | 每次呼叫本機 HTTP API 只加入一個 attempt，入列成功後立即回覆已受理。回應不包含查詢結果或 Codex 輸出。 | 暫停 queue 的執行並呼叫 API。確認已收到受理回應，而且只有一個新 attempt 入列、GitHub 查詢尚未發生。 |
| AC-06 | 每筆被選中的 Issue 都由 Codex CLI 建立一個新 session。Session 實際儲存的名稱可由 Issue 編號辨識。Codex 收到由獨立變數提供的調查 prompt，以及該筆 Issue 的編號、標題和內文，並產出調查建議。 | 修改 prompt 變數後，使用真實 Codex CLI 處理兩筆內容不同的測試 Issue。以 Issue 編號各自找回新建的 Codex session，確認 Codex 顯示的實際名稱、收到的三個欄位及新版 prompt，並檢查各自的調查建議。 |
| AC-07 | 每個 attempt 重新搜尋目標 repo，選出仍開啟、具有 `agent:approved` 且沒有 `agent:running` 或 `agent:replied` 的 Issue 中建立時間最早的一筆。有多筆符合條件時只處理該筆。沒有符合條件的 Issue 時，該次 attempt 結束且不建立 Codex session。 | 準備兩筆建立時間不同的合格 Issue，讓查詢結果先列出較新的那筆，並混入更早建立但不合格的 Issue。確認第一個 attempt 只處理最早建立的合格 Issue，第二個 attempt 重新搜尋後才處理另一筆。兩筆都完成後再觸發，確認沒有建立新 session。 |
| AC-08 | 開始處理前加上 `agent:running`。將 Codex 建議貼到對應 GitHub Issue，留言成功後加上 `agent:replied` 並移除 `agent:running`。有任一 label 的 Issue 都會被後續查詢略過。 | 驗證 Codex 開始前已加上 `agent:running`，建議尚未貼出時未標為 `agent:replied`，留言成功後確認內容、目標 Issue 和兩個 label。另讓後續查詢各回傳一筆標記為 `agent:running` 和 `agent:replied` 的 Issue，確認兩筆都沒有再次執行。 |
| AC-09 | GitHub 查詢、Codex 執行、GitHub 留言或 label 更新回報失敗時，當次 attempt 直接結束，queue 接著執行下一個已入列的 attempt。若已加上 `agent:running`，保留該 label。失敗的 attempt 不會重新入列。 | 讓兩個 attempt 入列，分別模擬第一個在各步驟失敗。確認第一個立即結束且未重新入列，第二個開始自己的 GitHub 搜尋。若第一個已加上 `agent:running`，確認該 label 仍在，且第二個 attempt 跳過該 Issue。 |

## 原型範圍

- 失敗重試與中斷恢復均留待後續版本，包括 queue 持久化、重啟後續跑，以及查找既有留言並補上 label。

## 實作驗證紀錄

- **驗證版本** · 以 `75d2a0b` 為基礎的 Scarab working tree
- **驗證環境** · Node.js 22.15.0、npm 10.9.2、GitHub CLI 2.102.0、Codex CLI 0.170.0
- **自動化驗證** · 在 `apps/scarab` 執行 `npm test`，8 項通過。本機 HTTP 使用真實連線，GitHub 遠端寫入與失敗情境使用測試替身。

| ID | 結果 | 觀察與證據 |
| --- | --- | --- |
| AC-03 | Passed | 自動化測試確認變更 repo 值後，查詢與寫入介面都使用同一個值。另透過 GitHub CLI 向預設的 `Lauviah0622/pilotfish` 發出一次唯讀查詢，成功回傳無合格 Issue。 |
| AC-04 | Passed | 用測試時鐘觸發定時請求，並用本機 HTTP 入列。把首筆 attempt 停在最後的 label 更新，確認後兩筆都等到更新完成才開始搜尋。 |
| AC-05 | Passed | 上一筆仍在執行時呼叫 `POST /poll`，收到 HTTP 202 和 `{"accepted":true}`。當下未執行該筆 GitHub 查詢。 |
| AC-06 | Passed | 真實 Codex 分別處理合成 Issue `#903211` 和 `#903212`，產出了各自的拼字修正建議。透過新啟動的 App Server 找回兩個 session，讀回 `Scarab scarab-validation/fixture #903211` 和 `Scarab scarab-validation/fixture #903212`，確認 session 內保留各自的 prompt、編號、標題和內文。 |
| AC-07 | Pending verification | GitHub 替身涵蓋分頁、排序、PR 與不合格 label 的排除。真實 repo 的唯讀查詢成功，當下沒有合格 Issue。待在有兩筆合格 Issue 的測試 repo 跑完整的逐筆流程。 |
| AC-08 | Pending verification | 使用測試替身驗證先標記 `agent:running`、再調查與留言、最後加上 `agent:replied` 並移除 `agent:running`。待在測試 repo 確認實際留言和兩個 label 的變化。 |
| AC-09 | Passed | 分別模擬搜尋、加上 running、Codex 調查、留言及完成狀態更新失敗。每次都觀察到下一個已入列的 attempt 開始搜尋，原請求沒有重新入列。 |

## 原始補充

- **哪些 Issue 要執行。** 前次討論提到 `open` 且有 `agent:approved` label。這次 spec 尚未定義篩選條件、同一筆 Issue 被再次查到時的行為，以及一次查到多筆時要選一筆或逐筆執行。
  - 多筆就逐筆執行  
  - 然後用 tag 當作狀態機？所以會有 agent:running, agent:replied 之類的東西
- **第一次查詢與同時觸發。** 啟動當下是否先查一次。手動 API 和定時查詢撞在一起時，手動請求要合併、排隊，還是回報忙碌。
  - 用類似 queue 的方式處理掉。所以 30 秒、API 都是先加入queue
- **手動 API 的契約。** API 是否指本機 HTTP endpoint，以及呼叫端要收到查詢結果，還是只需要知道本次觸發已受理。
  - 對，指向本地的 http，response 就簡單直接回已觸發跟 issue 的訊息就好，不用回處理的結果
- **Prompt 怎麼執行。** 是否使用 Codex CLI，以及 Issue 的編號、標題和內文是否要作為執行輸入。這會決定 AC-06 要如何驗證真實的執行結果。
  - 先簡單的用 codex CLI 建立一個 session，然後把 session name 改掉，以及單純的說：請依照 issue 內容調查給予建議這樣


 1. **AC-04、AC-07｜Queue 的處理範圍。** Codex 正在處理上一批 Issue 時，下一次 GitHub 查詢要照常執行，還是等上一批 Issue 全部處理完才開始查？手動 API 和定時查詢都適用這個規則嗎？
     2. 我調整一下好了，每次的 http 跟 30 秒都只是把 attempt 放進 queue 裡面。 queue 裡面的項目執行的時候，進行整個 issue 的搜尋。
 2. **AC-04｜第一次 polling。** Scarab 啟動時要立即查一次，還是啟動 30 秒後才查第一次？
    - 立即查一次
 3. **AC-05｜GitHub 查詢失敗。** 手動查詢因 GitHub 連線或查詢錯誤而失敗時，HTTP 要回哪種狀態和錯誤資訊，讓呼叫端能區分「查詢失敗」和「查詢成功但沒有符合條件的 Issue」？
     - 呃這樣就沒有這個問題了，假如依照第一點的話。
 4. **AC-06｜Codex 的輸入。** 每次調查要傳哪些 Issue 資訊給 Codex？例如編號、標題和內文是否都要傳？
     - 標題、內文，然後還有編號都要傳。
 5. **AC-07、AC-08｜篩選與完成。** 是否只處理仍開啟且有 `agent:approved` 的 Issue？建議留在 Codex session 就算完成，還是要貼到 GitHub Issue 後才算完成？完成後要用哪個 label？
     - 要把內容貼到 GitHub 一issue 之後才算完成。那完成之後使用 `agent:replied` 的 tag
 6. **AC-08｜失敗與重試。** Codex 執行失敗或 Scarab 中斷後，卡在 `agent:running` 的 Issue 要自動重試，還是由你手動解除狀態後才重跑？
   - 先不要自動重試，手動解除狀態之後再重試。

  
  
1. **AC-07｜候選條件。** 是否沿用之前提到的規則，只處理仍開啟且有 `agent:approved` 的 Issue？`agent:running` 和 `agent:replied` 會排除。
    - 可以，這點沒問題  

3. **AC-08、AC-09｜留言後中斷。** 如果建議已貼到 GitHub，但 Scarab 在加上 `agent:replied` 前中斷，手動處理時要先確認既有留言、直接補 `agent:replied`，還是希望重跑時由 Scarab 辨識既有留言、只補 label？
    - 先簡單作吧，我知道會有很多 edge case 會在 scarab 被中斷，或者是 API 有問題的處理，但那個會需要在本地持久化。我目前先不想處理那個部分
2. **AC-04、AC-07｜下一次搜尋。** 每個 attempt 輪到時才搜尋已經明確。若這次搜尋找到兩筆 Issue，下一個 attempt 可以在兩筆都還沒處理完時先搜尋，還是要等整批處理結束才搜尋？
    - 不太懂你的意思，目前理論上每次只會有一筆正在執行，先不提可能狀態是 running 但可能因為服務中斷而處理到一半的狀況
