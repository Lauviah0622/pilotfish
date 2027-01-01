---
projects:
- '[[docs/archive/tasknotes/Markdown 與程式碼的 comment block 查找]]'
status: in-progress
priority: normal
tags:
- task
id: fefc8c6e-a851-4d85-9360-dbc2eaca0d59
dateCreated: '2027-01-01T07:45:43.819+00:00'
dateModified: '2027-01-01T07:54:33.860+00:00'
---
# 建立相鄰 comment block 定位案例

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

沿用 [[docs/archive/tasknotes/Contract tests]] 的 fixtures，先查既有測例，補足缺口。使用 Journal 的六行 Markdown 範例，另以 Python 的連續 # 和 TypeScript 的單一 /* … */ 各建立一組 action、reply、action。

- [ ] 每組逐行列出預期的 block 類型、起訖位置與游標行。Markdown 第 1～2、3～4、5～6 行各自成組，第 4 行命中 For User。
- [ ] 以現有查找器執行可比較的案例，記錄實際結果與差異。待決案例單列，等確認後再寫入預期值。

## 2027-01-01 進度（f79d927）

以 tsc 編譯現有 findAgentActionLine，在 Node 逐行測試行尾游標。下列數字為回傳的 action 行號（從 1 起算），無表示 undefined。

| 格式 | 第 1～6 行 |
| --- | --- |
| Markdown | 無、無、無、無、無、無 |
| Python 連續 # | 1、1、1、1、5、5 |
| TypeScript 單一 /* … */ | 5、5、5、5、5、5 |

預期指令行號為 1、1、3、4、5、5。Markdown 會走游標行回退，Python 回覆指向前一則，TypeScript 前四行指向最後一則。現有查找器只回傳 action 行號。仍需把三組案例及預期範圍存成可重跑的 fixtures。
