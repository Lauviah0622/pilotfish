import test from 'node:test'
import assert from 'node:assert/strict'
import * as fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { parse } from 'yaml'
import { methods } from '../init/methods.js'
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
