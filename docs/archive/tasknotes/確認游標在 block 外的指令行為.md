---
projects:
- '[[docs/archive/tasknotes/Markdown 與程式碼的 comment block 查找]]'
status: open
priority: normal
tags:
- task
id: 993596a1-b620-48eb-81f4-fcdc7d2a4474
dateCreated: '2027-01-01T07:45:44.046+00:00'
dateModified: '2027-01-01T07:45:44.046+00:00'
---
# 確認游標在 block 外的指令行為

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

請使用者確認一般文字、普通註解及檔尾沒有下一則請求時的行為。逐一比較 makeAgentCommand 與程式碼協定的 file:line。

- [ ] 每種位置都列出兩個入口的預期結果，確認何時使用游標行、何時向下找、找不到時如何處理。
- [ ] 將確認結果寫入規格及指令驗收案例。
