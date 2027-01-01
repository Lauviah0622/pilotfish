import test from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync, spawnSync } from 'node:child_process'
import { parse } from 'yaml'
import { previousSummaryGuide, entry, previousEntry, previousMigration, migration, previousProgressGuide, legacyTasksGuide, groupedHandoffGuide, previousHandoffGuide, methods } from '../init/methods.js'
import { apply, plan } from '../init/plan.js'

const root = path.resolve(import.meta.dirname, '../../..')
const cli = path.join(root, 'apps/leprechaun/bin/leprechaun')
const run = input => execFileSync(cli, ['init'], { input, encoding: 'utf8' })
const read = name => fs.readFileSync(name, 'utf8')
const files = () => Object.fromEntries(fs.readdirSync('.', { recursive: true }).sort()
  .filter(name => fs.lstatSync(name).isFile()).map(name => [name, read(name)]))

test.beforeEach(t => {
  const cwd = process.cwd()
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'leprechaun-'))
  process.chdir(dir)
  t.after(() => {
    process.chdir(cwd)
    fs.rmSync(dir, { recursive: true, force: true })
  })
  fs.mkdirSync('docs/journal', { recursive: true })
  fs.mkdirSync('docs/tasknotes')
  fs.writeFileSync('docs/journal/20261230.md', '# Existing discussion')
  fs.writeFileSync('docs/tasknotes/M1.md', '---\nstatus: done\n---\n')
  fs.writeFileSync('AGENTS.md', '# Pilotfish\nRead leprechaun.yaml first.\n')
  fs.writeFileSync('leprechaun.yaml', 'framework:\n  path: .leprechaun\npacks: []\nskills: []\nworkflows: []\n')
  fs.appendFileSync('AGENTS.md', '\nLocal edit')
  fs.appendFileSync('leprechaun.yaml', '\n# Keep this comment\n')
})

test('AC-01/02 empty, back, conflict and cancel leave original edits intact', () => {
  const initial = files()
  for (const input of ['\n', '2\n', '2\nn\n', 'a\nc\n\n']) {
    assert.match(run(input), /未寫入/)
    assert.deepEqual(files(), initial)
  }
  const output = run('5\nb\na\n\n')
  const [one, all] = output.split('核對本地規則')
  assert.match(one, /新增 docs\/leprechaun\/handoff.md/)
  assert.doesNotMatch(one, /新增 docs\/leprechaun\/(journal|tasks).md/)
  for (const { id } of methods) assert.ok(all.includes('新增 docs/leprechaun/' + id + '.md'))
  assert.deepEqual(files(), initial)
})

for (const [index, method] of methods.entries()) {
  test('AC-02/10 single method ' + method.id, () => {
    run((index + 1) + '\ny\n')
    assert.deepEqual(parse(read('leprechaun.yaml')).adoption, [method.id])
    assert.deepEqual(fs.readdirSync('docs/leprechaun').sort(), [method.id + '.md', 'local.md', 'migration.md'].sort())
    assert.ok(read('docs/leprechaun/' + method.id + '.md').includes(method.guide))
    assert.match(read('AGENTS.md'), /adoption/)
    const skill = 'leprechaun-' + method.id
    assert.deepEqual(fs.readdirSync('.agents/skills'), [skill])
    const native = read('.agents/skills/' + skill + '/SKILL.md')
    assert.equal(parse(native.split('---')[1]).name, skill)
    assert.ok(native.includes(method.guide))
  })
}

test('AC-03/08 preview equals files, preserve original data and local overrides', () => {
  const initial = files()
  const preview = plan(methods.map(m => m.id))
  const output = run('a\ny\n')
  for (const { file, after } of preview) {
    assert.ok(output.includes('+ ' + after.replaceAll('\n', '\n+ ')), file)
    assert.equal(read(file), after)
  }
  for (const [file, text] of Object.entries(initial)) assert.ok(read(file).startsWith(text))
  assert.match(output, /另開 AI Session/)
  fs.appendFileSync('docs/leprechaun/local.md', '明示要求才寫日誌')
  const adopted = files()
  assert.match(run('a\ny\n'), /明示要求才寫日誌/)
  assert.deepEqual(files(), adopted)
})

test('AC-04 stale preview, managed conflict, unsafe paths and incompatible config', () => {
  const stale = plan(['journal'])
  fs.appendFileSync('AGENTS.md', 'concurrent change')
  const changed = files()
  assert.throws(() => apply(stale), /預覽已過期/)
  assert.deepEqual(files(), changed)
  fs.symlinkSync('../', 'docs/leprechaun')
  assert.throws(() => plan(['journal']), /非一般目錄/)
  fs.unlinkSync('docs/leprechaun')
  fs.mkdirSync('docs/leprechaun')
  fs.writeFileSync('docs/leprechaun/journal.md', 'Local policy')
  fs.appendFileSync('leprechaun.yaml', 'adoption: [unknown]\n')
  const conflict = files()
  const output = run('2\ny\n')
  assert.match(output, /衝突 docs\/leprechaun\/journal.md/)
  assert.match(output, /- Local policy/)
  assert.ok(output.includes(methods[1].guide))
  assert.match(output, /衝突 leprechaun.yaml/)
  assert.deepEqual(files(), conflict)
})

test('AC-09 simulated second publication failure, retry and additive adoption', t => {
  const original = fs.linkSync
  t.mock.method(fs.default, 'linkSync', (src, dest) => {
    if (dest.endsWith('migration.md')) throw new Error('EACCES ' + dest)
    original(src, dest)
  })
  assert.throws(() => apply(plan(['journal'])), /EACCES docs\/leprechaun\/migration.md\n已寫入 docs\/leprechaun\/local.md\n未寫入 docs\/leprechaun\/migration.md.*AGENTS.md\n請檢查/)
  assert.deepEqual(fs.readdirSync('docs/leprechaun'), ['local.md'])
  run('2\ny\n')
  run('5\ny\n')
  assert.deepEqual(parse(read('leprechaun.yaml')).adoption, ['journal', 'handoff'])
  assert.equal(read('AGENTS.md').split('<!-- leprechaun:adoption -->').length, 2)
})

test('AC-04 preserve a customized entry and reject invalid YAML', () => {
  run('1\ny\n')
  fs.writeFileSync('AGENTS.md', read('AGENTS.md').replace('先讀', '不要讀'))
  fs.appendFileSync('leprechaun.yaml', 'broken: [')
  const before = files()
  const output = run('a\ny\n')
  assert.match(output, /衝突 AGENTS.md/)
  assert.match(output, /衝突 leprechaun.yaml/)
  assert.deepEqual(files(), before)
})

test('Task Management works outside Pilotfish and honors existing TaskNotes settings', () => {
  const project = fs.mkdtempSync(path.join(process.cwd(), 'empty-'))
  process.chdir(project)
  const call = (...args) => execFileSync(cli, args, { encoding: 'utf8' })
  const tasks = (...args) => JSON.parse(call('tasks', ...args))
  assert.match(run('3\ny\n'), /leprechaun tasks list --all/)
  assert.doesNotMatch(read('docs/leprechaun/tasks.md'), /apps\/leprechaun/)
  const installed = files()
  assert.match(call('status'), /TaskNotes 可用，任務 docs\/tasknotes/)
  assert.deepEqual(tasks('list', '--all', '--query', '第一項'), [])
  assert.deepEqual(files(), installed)
  const task = tasks('create', '第一項')
  assert.equal(task.path, 'docs/tasknotes/第一項.md')
  assert.equal(tasks('read', task.id).path, task.path)
  assert.equal(tasks('list', '--all', '--query', '第一項')[0].id, task.id)
  const current = files()
  run('3\ny\n')
  assert.deepEqual(files(), current)

  fs.appendFileSync('leprechaun.yaml', 'taskNotes:\n  tasksFolder: tasks\n')
  assert.match(call('status'), /任務 tasks，封存 tasks\/archive/)
  assert.equal(tasks('create', '既有目錄').path, 'tasks/既有目錄.md')
  const config = '.obsidian/plugins/tasknotes'
  fs.mkdirSync(config, { recursive: true })
  fs.writeFileSync(config + '/data.json', JSON.stringify({ tasksFolder: 'work/items', archiveFolder: 'work/archive' }))
  const conflict = spawnSync(cli, ['tasks', 'create', '衝突'], { encoding: 'utf8' })
  assert.equal(conflict.status, 1)
  assert.match(conflict.stderr, /Conflicting tasksFolder/)
  assert.equal(fs.existsSync('work/items'), false)
  fs.writeFileSync('leprechaun.yaml', installed['leprechaun.yaml'])
  assert.match(call('status'), /work\/items/)
  assert.equal(tasks('create', '第二項').path, 'work/items/第二項.md')
  assert.equal(read(task.path), current[task.path])
})

test('Only unmodified legacy instructions upgrade and missing uv is reported', () => {
  run('3\ny\n')
  const guide = 'docs/leprechaun/tasks.md'
  const prior = '# Task Management (TaskNotes)\n\n' + legacyTasksGuide + '\n'
  fs.writeFileSync(guide, prior)
  assert.match(run('3\ny\n'), /變更 docs\/leprechaun\/tasks.md/)
  assert.match(read(guide), /leprechaun tasks list/)
  fs.writeFileSync(guide, prior + '自訂內容')
  const before = files()
  assert.match(run('3\ny\n'), /衝突 docs\/leprechaun\/tasks.md/)
  assert.deepEqual(files(), before)
  const missing = spawnSync(process.execPath, [path.resolve(path.dirname(cli), '../leprechaun.js'), 'status'], {
    env: { ...process.env, PATH: process.cwd() }, encoding: 'utf8',
  })
  assert.equal(missing.status, 1)
  assert.match(missing.stderr, /找不到 uv/)
  assert.doesNotMatch(missing.stdout, /TaskNotes 可用/)
})

test('RF4a upgrades both handoff entries and preserves custom guidance', () => {
  run('5\ny\n')
  const entries = ['docs/leprechaun/handoff.md', '.agents/skills/leprechaun-handoff/SKILL.md']
  const { guide } = methods.find(method => method.id === 'handoff')
  for (const file of entries) {
    assert.match(read(file), /先列 Doing.*Todo.*最多一句，只列總數和主要類別/)
  }
  for (const older of [previousHandoffGuide, groupedHandoffGuide, previousSummaryGuide]) {
    for (const file of entries) fs.writeFileSync(file, read(file).replace(guide, older))
    run('5\ny\n')
    for (const file of entries) assert.ok(read(file).includes(guide))
  }
  fs.appendFileSync(entries[1], 'Custom guidance')
  const custom = files()
  run('5\ny\n')
  assert.deepEqual(files(), custom)
})

test('RF4b upgrades progress guidance and preserves local edits', () => {
  run('4\ny\n')
  const entries = ['docs/leprechaun/progress.md', '.agents/skills/leprechaun-progress/SKILL.md']
  const { guide } = methods.find(method => method.id === 'progress')
  for (const file of entries) {
    assert.match(read(file), /預設只讀既有證據.*本次獲准.*外部服務時另核對授權/)
    fs.writeFileSync(file, read(file).replace(guide, previousProgressGuide))
  }
  run('4\ny\n')
  for (const file of entries) assert.ok(read(file).includes(guide))
  fs.appendFileSync(entries[0], 'Custom guidance')
  const custom = files()
  run('4\ny\n')
  assert.deepEqual(files(), custom)
})

test('upgrade the agent entry and migration guide without replacing project rules', () => {
  run('2 5\ny\n')
  const agent = read('AGENTS.md').replace(entry, previousEntry).replaceAll('\n', '\r\n')
  fs.writeFileSync('AGENTS.md', agent)
  fs.writeFileSync('docs/leprechaun/migration.md', previousMigration)
  const output = run('2 5\ny\n')
  assert.equal(read('AGENTS.md'), agent.replace(previousEntry.replaceAll('\n', '\r\n'), entry.replaceAll('\n', '\r\n')))
  assert.equal(read('docs/leprechaun/migration.md'), migration)
  assert.match(output, /只更新指定日誌/)
  assert.match(output, /預期唯讀/)
  assert.doesNotMatch(output, /leprechaun tasks create/)
  const upgraded = files()
  run('2 5\ny\n')
  assert.deepEqual(files(), upgraded)
})
