---
blockedBy:
  - uid: 51bbd9db-21d3-4759-945c-6b5ee73d132e
  - uid: 993596a1-b620-48eb-81f4-fcdc7d2a4474
projects:
- '[[docs/archive/tasknotes/Markdown 與程式碼的 comment block 查找]]'
status: open
priority: normal
tags:
- task
id: 1cff7884-8e58-4325-8858-5332db0aa8aa
dateCreated: '2027-01-01T07:45:49.332+00:00'
dateModified: '2027-01-01T07:45:49.332+00:00'
---
# 驗收 VS Code 回覆行號複製

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

接續 [[docs/archive/tasknotes/VS Code 複製指令指定位置]] 的行號與 Markdown 定位驗收。將 makeAgentCommand 接到共用查找器。

- [ ] 在 VS Code 開啟六行範例 note.md，使用空前綴與單一游標。第 2、4、6 行分別複製 note.md:1、note.md:4、note.md:5。第 3 行複製 note.md:3。
- [ ] 在程式碼的 pending 和 done 回覆內複製游標行，請求內複製 action 起始行。核對 block 外的已確認行為及既有多行選取、路徑和前綴。
- [ ] 附實際剪貼簿結果及 pnpm run test:unit 的結果。
