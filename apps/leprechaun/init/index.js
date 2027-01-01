import { createInterface } from 'node:readline'
import { methods } from './methods.js'
import { apply, plan } from './plan.js'

function show(prefix, text) {
  const safe = text.replace(/[\x00-\x08\x0b-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g,
    c => JSON.stringify(c).slice(1, -1).replace(c, '\\u' + c.charCodeAt(0).toString(16)))
  console.log(prefix + safe.replaceAll('\n', '\n' + prefix))
}

function preview(files) {
  console.log('專案維護 docs/leprechaun/local.md、既有規則與設定。CLI 管理方法指引、遷移指引、入口區塊與 adoption 清單。')
  console.log('Skill 可由 init 重建。日誌、任務及接續索引由專案維護，init 不寫入這些資料。')
  for (const { file, before: { text }, after, conflict } of files) {
    const action = conflict ? '衝突' : text === undefined ? '新增' : text === after ? '沿用' : '變更'
    console.log('\n' + action + ' ' + file, conflict ?? '')
    if (text === after && !conflict) show('  ', text)
    else {
      if (text !== undefined) show('- ', text)
      show('+ ', after)
    }
  }
}

export async function run() {
  const input = createInterface({ input: process.stdin, output: process.stdout })
  const lines = input[Symbol.asyncIterator]()
  async function ask(prompt) {
    process.stdout.write(prompt + ' ')
    return (await lines.next()).value?.trim().toLowerCase() ?? ''
  }
  try {
    console.log('Leprechaun init · ' + process.cwd() + '\n保留原有方法，只新增選項。')
    while (true) {
      methods.forEach(({ name, summary }, i) => console.log(i + 1, name, summary))
      const choice = await ask('輸入編號（空格或逗號分隔） / a 全選 / Enter 取消')
      if (!choice || choice === 'q') break
      const numbers = choice === 'a' ? methods.map((_, i) => String(i + 1)) : choice.split(/[,，\s]+/)
      if (!numbers.every(n => /^[1-5]$/.test(n))) {
        console.log('請重新選擇。')
        continue
      }
      const files = plan([...new Set(numbers.map(n => methods[n - 1].id))])
      preview(files)
      const blocked = files.some(i => i.conflict)
      const answer = await ask(blocked ? '衝突未解，無法寫入。b 返回 / Enter 取消'
        : '核對本地規則與方法。y 確認相容並寫入 / c 有衝突返回 / b 改選 / Enter 取消')
      if (answer === 'b' || answer === 'c') continue
      if (blocked || answer !== 'y') break
      const done = apply(files)
      console.log('已寫入 ' + (done.join(', ') || '無變更') + '。未完成項目 無。')
      console.log('執行 leprechaun status 查看方法與工具。')
      const active = methods.filter(({ id }) => files.some(item => item.file === 'docs/leprechaun/' + id + '.md'))
      for (const { name, trial } of active) console.log(name + ' · ' + trial)
      if (active.some(({ id }) => id === 'tasks')) {
        console.log('先用 leprechaun tasks list --all 查重。經授權後用 leprechaun tasks create "任務標題" 建立，並用 leprechaun tasks read "回傳的 ID" 讀回。')
      }
      console.log('遷移會更新接續索引，選用 Task Management 時也可建立任務。原件保留。')
      console.log('另開 AI Session，替換範圍後送出「請從 AGENTS.md 開始，依 docs/leprechaun/migration.md 自主遷移 <來源路徑和章節>，回報接續索引和 legacy 位置。」')
      return
    }
    console.log('已取消，未寫入。')
  } finally {
    input.close()
  }
}
