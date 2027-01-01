---
blockedBy:
  - uid: fefc8c6e-a851-4d85-9360-dbc2eaca0d59
  - uid: 606af042-d08b-4442-90ea-0c14371b9fe6
projects:
- '[[docs/archive/tasknotes/Markdown 與程式碼的 comment block 查找]]'
status: open
priority: normal
tags:
- task
id: 51bbd9db-21d3-4759-945c-6b5ee73d132e
dateCreated: '2027-01-01T07:45:49.211+00:00'
dateModified: '2027-01-01T07:45:49.211+00:00'
---
# 實作共用 comment block 查找

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

先依語法辨識註解，再按協定標記定位游標所在的 block。相鄰案例可先實作，空白行的驗收依確認結果補齊。

- [ ] 查找結果包含註解範圍、block 類型與起訖位置、游標位置。Markdown 的 For Agent 和 For User、程式碼的 action 和 reply 各自定位。
- [ ] 同一段 /* … */ 中，游標在第一則請求時命中第一則。一般引用、普通註解與程式碼字串中的標記不產生誤判。
- [ ] 相鄰案例與已確認的空白行案例通過，附 VS Code 單元測試結果。
