---
projects:
- '[[docs/archive/tasknotes/Markdown 與程式碼的 comment block 查找]]'
status: open
priority: normal
tags:
- task
id: 606af042-d08b-4442-90ea-0c14371b9fe6
dateCreated: '2027-01-01T07:45:43.929+00:00'
dateModified: '2027-01-01T07:45:43.929+00:00'
---
# 確認 comment block 空白行邊界

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

請使用者確認只有註解符號的行與完全空白行如何影響邊界。提案是前者分段，後者結束。

- [ ] 以 Markdown 的 >、Python 的 #、連續 // 和 /* … */ 內的空行各列一例，標出空行前後及空行本身的預期命中範圍。
- [ ] 記錄確認結果與例外，回寫規格及定位案例。
