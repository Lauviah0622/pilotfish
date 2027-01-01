import fs from 'node:fs'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { isDeepStrictEqual } from 'node:util'
import { parseDocument, isMap } from 'yaml'
import { previousSummaryGuide, previousProgressGuide, previousMigration, previousEntry, entry, legacyTasksGuide, groupedHandoffGuide, previousHandoffGuide, methods, migration } from './methods.js'

const directory = 'docs/leprechaun'
const manifest = 'leprechaun.yaml'
const local = `# 專案本地規則

在這裡補充本地限制，重跑 init 會保留。遵守專案既有規則，先確認文件位置與寫入權限。
`

function snapshot(file) {
  let current = ''
  for (const part of file.split('/')) {
    current = path.join(current, part)
    const stat = fs.lstatSync(current, { throwIfNoEntry: false })
    if (!stat) return {}
    if (current !== file) {
      if (!stat.isDirectory()) throw new Error('非一般目錄 ' + current)
    } else {
      if (!stat.isFile()) throw new Error('非一般檔案 ' + file)
      const bytes = fs.readFileSync(file)
      const text = bytes.toString()
      if (!Buffer.from(text).equals(bytes) || text.includes('\0')) throw new Error('需要 UTF-8 ' + file)
      return { text, mode: stat.mode & 0o777, ino: stat.ino }
    }
  }
}

function append(text, block) {
  const nl = text.includes('\r\n') ? '\r\n' : '\n'
  return text + (text && !text.endsWith('\n') ? nl : '') + block.replaceAll('\n', nl) + nl
}

function config(text, selected) {
  const doc = parseDocument(text)
  const data = doc.toJS() ?? {}
  if (doc.errors.length || doc.warnings.length || (doc.contents && !isMap(doc.contents))) {
    throw new Error('需要單一 YAML mapping')
  }
  const previous = Object.hasOwn(data, 'adoption') ? data.adoption : []
  if (!Array.isArray(previous) || previous.some(id => !methods.some(m => m.id === id))
      || new Set(previous).size !== previous.length) throw new Error('無法辨認 adoption')
  const ids = [...new Set([...previous, ...selected])]
  if (previous.length === ids.length) return { ids, after: text }
  const line = 'adoption: [' + ids.join(', ') + ']'
  let after
  if (doc.has('adoption')) {
    const node = doc.get('adoption', true)
    if (!node.flow || node.anchor || node.tag || node.items.some(item => item.anchor || item.comment || item.commentBefore)) {
      throw new Error('請先整理 adoption 為單行清單')
    }
    const [start, end] = node.range
    if (/[\n#]/.test(text.slice(start, end))) throw new Error('adoption 含自訂內容')
    after = text.slice(0, start) + line.slice('adoption: '.length) + text.slice(end)
  } else {
    after = append(text, line)
  }
  const result = parseDocument(after)
  if (result.errors.length || !isDeepStrictEqual(result.toJS(), { ...data, adoption: ids })) {
    throw new Error('無法安全整合 YAML')
  }
  return { ids, after }
}

export function adoptedMethods() {
  const text = snapshot(manifest).text ?? ''
  return config(text, []).ids
}

export function plan(selected) {
  const files = []
  function add(file, propose, fallback) {
    const before = snapshot(file)
    const item = { file, before }
    files.push(item)
    try {
      item.after = propose(before.text)
    } catch (error) {
      item.conflict = error.message
      item.after = fallback
    }
    return item
  }
  const managed = (file, content, previous = []) => add(file, text => {
    if (text !== undefined && text !== content && !previous.includes(text)) throw new Error('受管內容已變更')
    return content
  }, content)

  let ids = selected
  const settings = add(manifest, (text = '') => {
    const result = config(text, selected)
    ids = result.ids
    return result.after
  }, 'adoption: [' + selected.join(', ') + ']')
  files.pop()
  add(directory + '/local.md', text => text ?? local)
  const oldMigration = previousMigration.replace(
    '同一交付範圍可分組，能獨立交付、有不同依賴或需分別驗收時拆成子項。區分阻擋開工與只影響驗收的條件。',
    '可按同一交付範圍分組，子項保留明細。')
  managed(directory + '/migration.md', migration, [oldMigration, previousMigration])
  for (const { id, name, guide, summary } of methods) {
    if (!ids.includes(id)) continue
    const content = '# ' + name + '\n\n' + guide + '\n'
    const previous = {
      tasks: [legacyTasksGuide],
      progress: [previousProgressGuide],
      handoff: [previousSummaryGuide, groupedHandoffGuide, previousHandoffGuide, previousHandoffGuide.replace('以任務的最新狀態為準，索引只保留入口與下一步。', '')],
    }[id] ?? []
    const older = previous.map(body => '# ' + name + '\n\n' + body + '\n')
    managed(directory + '/' + id + '.md', content, older)
    const skill = 'leprechaun-' + id
    const header = '---\nname: ' + skill + '\ndescription: ' + summary + '\n---\n'
    const prefix = header + '\n先讀專案規則與 docs/leprechaun/local.md，確認 leprechaun.yaml 的 adoption 包含 ' + id + '。依專案限制與使用者授權執行。\n\n'
    managed('.agents/skills/' + skill + '/SKILL.md', prefix + content, older.map(body => prefix + body))
  }
  files.push(settings)
  add('AGENTS.md', (text = '') => {
    if (!text.includes('leprechaun:adoption')) return append(text, entry)
    const normalized = text.replaceAll('\r\n', '\n')
    const installed = ('\n' + normalized + '\n').includes('\n' + previousEntry + '\n') ? previousEntry : entry
    if (!normalized.split('\n').some(l => l === '<!-- leprechaun:adoption -->')
        || !('\n' + normalized + '\n').includes('\n' + installed + '\n')
        || normalized.split('leprechaun:adoption').length !== 3) {
      throw new Error('入口標記或內容衝突')
    }
    if (installed === entry) return text
    const nl = text.includes('\r\n') ? '\r\n' : '\n'
    const oldBlock = previousEntry.replaceAll('\n', nl)
    if (!text.includes(oldBlock)) throw new Error('入口換行格式衝突')
    return text.replace(oldBlock, entry.replaceAll('\n', nl))
  }, entry)
  return files
}

function check(item) {
  if (!isDeepStrictEqual(snapshot(item.file), item.before)) throw new Error('預覽已過期 ' + item.file)
}

function publish(item) {
  const { file, before, after } = item
  fs.mkdirSync(path.dirname(file), { recursive: true })
  const temp = file + '.' + randomUUID()
  const fd = fs.openSync(temp, 'wx', before.mode ?? 0o644)
  try {
    try {
      fs.writeFileSync(fd, after)
    } finally {
      fs.closeSync(fd)
    }
    check(item)
    if (before.text === undefined) fs.linkSync(temp, file)
    else {
      fs.chmodSync(temp, before.mode)
      fs.renameSync(temp, file)
    }
  } finally {
    fs.rmSync(temp, { force: true })
  }
}

export function apply(files) {
  const pending = files.filter(i => i.before.text !== i.after)
  const done = []
  try {
    for (const item of files) {
      if (item.conflict) throw new Error('衝突 ' + item.file)
      check(item)
    }
    while (pending.length) {
      check(pending[0])
      publish(pending[0])
      done.push(pending.shift().file)
    }
    return done
  } catch (error) {
    throw new Error([error.message, '已寫入 ' + (done.join(', ') || '無'),
      '未寫入 ' + pending.map(i => i.file).join(', '),
      '請檢查差異、路徑與權限，再重跑 init 重新預覽。'].join('\n'))
  }
}
