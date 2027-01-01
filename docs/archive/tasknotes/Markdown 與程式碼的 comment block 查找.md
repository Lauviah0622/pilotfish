---
status: in-progress
priority: normal
tags:
- task
id: 416e39f7-69fb-4c83-8648-d968adc9f185
dateCreated: '2027-01-01T07:45:41.990+00:00'
dateModified: '2027-01-01T07:54:33.632+00:00'
---
# Markdown 與程式碼的 comment block 查找

[討論紀錄](../journal/20270101.md#markdown-與程式碼的-comment-block-查找)

目標是讓游標命中所在的請求或回覆。先建立相鄰案例，並行釐清兩項待決規則。查找器可先處理已確認的案例，再補上空白行規則。指令整合時核對 block 外的行為。

- [ ] 子任務均有驗收紀錄，兩項決策已回寫規格。
- [ ] Markdown 與程式碼都能定位相鄰的請求和回覆，VS Code 實際複製的行號符合預期。附測試結果與剪貼簿範例。

## 2027-01-01 進度（f79d927）

已確認相鄰回覆的游標行為，完成三種格式的現況比對，詳見 [[docs/archive/tasknotes/建立相鄰 comment block 定位案例]]。兩項邊界決策待確認。共用查找器與指令整合待實作。工作區缺少 apps/vscode/node_modules，完整單元測試與 VS Code 剪貼簿驗收待執行。
