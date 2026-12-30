import assert from 'node:assert/strict'
import { execFile, execFileSync, spawnSync } from 'node:child_process'
import * as fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { test } from 'node:test'
import { promisify } from 'node:util'
import fsExt from 'fs-ext'
import { parse } from 'yaml'

const app = path.resolve(import.meta.dirname, '../..')
const cli = path.join(app, 'leprechaun.js')
const jsProject = path.join(import.meta.dirname, 'fixtures', 'js-project')
const exec = promisify(execFile)

function fixture(t, project) {
  const workspace = fs.mkdtempSync(path.join(os.tmpdir(), 'leprechaun-test-'))
  t.after(() => fs.rmSync(workspace, { recursive: true, force: true }))
  const target = path.join(workspace, 'target')
  const source = path.join(workspace, 'src')
  if (project) {
    fs.cpSync(project, target, { recursive: true })
  } else {
    fs.mkdirSync(target)
  }
  fs.cpSync(path.join(app, 'src'), source, { recursive: true })

  const at = relative => path.join(target, relative)
  const read = relative => fs.readFileSync(at(relative), 'utf8')
  const write = (relative, contents) => fs.writeFileSync(at(relative), contents)
  const manifest = () => parse(read('leprechaun.yaml'))
  const args = (...options) => [cli, '--target', target, '--source', source, ...options]

  function run(options, expectedStatus = 0, timeout = 5000) {
    const result = spawnSync(process.execPath, args(...options), { encoding: 'utf8', timeout })
    if (result.error) throw result.error
    assert.equal(result.status, expectedStatus, result.stdout + result.stderr)
    return result.stderr
  }

  function snapshot() {
    const entries = fs.readdirSync(target, { recursive: true, withFileTypes: true })
    return Object.fromEntries(entries.map(entry => {
      const absolute = path.join(entry.parentPath, entry.name)
      return [path.relative(target, absolute), entry.isFile() ? fs.readFileSync(absolute) : null]
    }))
  }

  return { target, source, at, read, write, manifest, args, run, snapshot }
}

function hookResponse(command, active) {
  const event = JSON.stringify({ stop_hook_active: active, session_id: 'fixture-session', turn_id: 'fixture-turn' })
  const result = spawnSync('sh', ['-c', command], { input: event, encoding: 'utf8', timeout: 5000 })
  if (result.error) throw result.error
  assert.equal(result.status, 0, result.stderr)
  return JSON.parse(result.stdout)
}

test('fresh install and add a Pack', t => {
  const { target, source, at, read, manifest, run, snapshot } = fixture(t, jsProject)
  const projectFiles = ['package.json', 'src/cart.js', 'test/cart.test.js', '.codex/hooks.json']
  const originalFiles = projectFiles.map(read)
  const instructions = read('AGENTS.md')
  run(['install'])

  assert.ok(read('AGENTS.md').startsWith(instructions + '\n## Leprechaun'))
  assert.match(read('AGENTS.md'), /leprechaun\.yaml/)
  assert.deepEqual(manifest().packs, [])
  assert.deepEqual(manifest().skills, ['capture-execution', 'compose-response', 'verify-acceptance'])
  assert.deepEqual(manifest().workflows, ['architecture-discussion', 'bug-fix', 'feature-development', 'repository-understanding'])
  assert.deepEqual(fs.readdirSync(at('.leprechaun/packs')), ['README.md'])
  const original = manifest()
  const skill = 'skills/compose-response/SKILL.md'
  assert.equal(read(path.join(original.framework.path, skill)), fs.readFileSync(path.join(source, skill), 'utf8'))

  run(['install', '--pack', 'frontend'])
  run(['install', '--pack', 'frontend'])

  assert.deepEqual(manifest(), { ...original, packs: ['frontend'] })
  assert.deepEqual(fs.readdirSync(at('.leprechaun/packs')).sort(), ['README.md', 'frontend.yaml'])
  const before = snapshot()
  run(['check'])
  assert.deepEqual(snapshot(), before)
  assert.deepEqual(projectFiles.map(read), originalFiles)

  // The fixture runs its own test runner outside the parent Node test worker.
  const env = { ...process.env }
  delete env.NODE_TEST_CONTEXT
  const cartTests = execFileSync(process.execPath, ['--test', 'test/cart.test.js'], {
    cwd: target, env, encoding: 'utf8', timeout: 5000,
  })
  assert.match(cartTests, /^(?:#|ℹ) pass 2$/m)
})

test('update overwrites resources and preserves the manifest', t => {
  const { source, at, read, write, run, snapshot } = fixture(t)
  run(['install', '--pack', 'frontend', '--workflow', 'bug-fix', '--skill', 'compose-response'])
  fs.renameSync(at('.leprechaun'), at('project-framework'))
  const original = read('leprechaun.yaml').replace('.leprechaun', 'project-framework') + '# Local preference\nowner: Local\n'
  write('leprechaun.yaml', original)

  const resources = [
    'workflows/bug-fix.md', 'skills/compose-response/SKILL.md', 'registry/chrome-devtools.yaml',
    'registry/ast-grep.yaml', 'packs/frontend.yaml', 'packs/flutter.yaml', 'assets/acceptance.md',
  ]
  for (const file of resources) write('project-framework/' + file, 'Local edit\n')
  fs.writeFileSync(path.join(source, 'workflows/new-workflow.md'), '# New workflow\n')
  fs.mkdirSync(path.join(source, 'skills/new-skill/assets'), { recursive: true })
  fs.writeFileSync(path.join(source, 'skills/new-skill/SKILL.md'), '# New skill\n')
  fs.writeFileSync(path.join(source, 'skills/new-skill/assets/.example'), 'Bundled support file')
  fs.writeFileSync(path.join(source, 'registry/new-tool.yaml'), 'id: new-tool\n')
  fs.writeFileSync(path.join(source, 'packs/frontend.yaml'),
    'id: frontend\ndependencies:\n  registry:\n    - id: new-tool\n  skills: [new-skill]\n')
  fs.mkdirSync(at('project-framework/logs'))
  write('project-framework/logs/local.md', 'Project log')

  run(['update'])
  run(['check'])

  assert.equal(read('leprechaun.yaml'), original)
  assert.equal(read('project-framework/logs/local.md'), 'Project log')
  assert.deepEqual(fs.readdirSync(at('project-framework/packs')).sort(), ['README.md', 'flutter.yaml', 'frontend.yaml'])
  resources.push('workflows/new-workflow.md', 'skills/new-skill/SKILL.md', 'skills/new-skill/assets/.example', 'registry/new-tool.yaml')
  for (const file of resources) {
    assert.deepEqual(fs.readFileSync(at('project-framework/' + file)), fs.readFileSync(path.join(source, file)), file)
  }
  const before = snapshot()
  run(['update'])
  assert.deepEqual(snapshot(), before)
})

test('update only adds missing fields to a legacy manifest', t => {
  const { read, write, manifest, run } = fixture(t)
  run(['install', '--pack', 'frontend'])
  const legacy = '---\r\n# Preserve this comment\r\nframework: { path: .leprechaun }\r\npacks: [frontend] # keep\r\nworkflows: []\r\n...\r\n'
  write('leprechaun.yaml', legacy)

  run(['update'])

  const addition = 'skills:\r\n- capture-execution\r\n- compose-response\r\n- verify-acceptance\r\n'
  assert.equal(read('leprechaun.yaml'), legacy.replace('framework:', addition + 'framework:'))
  assert.deepEqual(manifest().workflows, [])
  assert.deepEqual(manifest().packs, ['frontend'])
})

test('update accepts a flow mapping manifest', t => {
  const { read, write, run } = fixture(t)
  run(['install'])
  write('leprechaun.yaml', '{framework: {path: .leprechaun}, packs: [], workflows: []} # keep\n')

  run(['update'])

  assert.equal(read('leprechaun.yaml'),
    '{skills: ["capture-execution","compose-response","verify-acceptance"], framework: {path: .leprechaun}, packs: [], workflows: []} # keep\n')
})

test('missing Pack dependencies fail before writing', t => {
  const { source, at, write, run, snapshot } = fixture(t)
  fs.writeFileSync(path.join(source, 'packs/broken.yaml'), 'id: broken\ndependencies:\n  skills: [missing-skill]\n')
  write('AGENTS.md', 'Local instructions')
  let before = snapshot()
  assert.match(run(['install', '--pack', 'broken'], 1), /Pack broken references missing file: skills\/missing-skill\/SKILL\.md/)
  assert.deepEqual(snapshot(), before)

  run(['install', '--pack', 'frontend'])
  fs.unlinkSync(at('.leprechaun/registry/chrome-devtools.yaml'))
  before = snapshot()
  assert.match(run(['check'], 1), /Pack frontend references missing file: registry\/chrome-devtools\.yaml/)
  assert.deepEqual(snapshot(), before)
})

test('update requires an existing manifest', t => {
  const { target, run } = fixture(t)
  assert.match(run(['update'], 1), /leprechaun\.yaml is missing/)
  assert.deepEqual(fs.readdirSync(target), [])
})

test('Codex install preserves other hooks and is idempotent', t => {
  const { read, run, snapshot } = fixture(t, jsProject)
  const existing = JSON.parse(read('.codex/hooks.json'))

  run(['install', '--agent', 'codex'])

  const installed = JSON.parse(read('.codex/hooks.json'))
  assert.deepEqual(installed.hooks.SessionStart, existing.hooks.SessionStart)
  const stopGroups = installed.hooks.Stop
  assert.deepEqual(stopGroups.slice(0, 1), existing.hooks.Stop)
  assert.equal(stopGroups.length, 2)
  const command = stopGroups.at(-1).hooks[0].command
  const firstStop = hookResponse(command, false)
  assert.match(firstStop.reason, /Session ID: fixture-session\. Turn ID: fixture-turn\./)
  assert.equal(firstStop.decision, 'block')
  assert.deepEqual(hookResponse(command, true), {})
  assert.match(firstStop.reason, /under framework\.path/)
  assert.doesNotMatch(command, /apps\/leprechaun\/src/)

  const before = snapshot()
  run(['install', '--agent', 'codex'])
  run(['update'])
  assert.deepEqual(snapshot(), before)
})

test('Codex install migrates the existing Pilotfish Stop hook', t => {
  const { at, read, write, run } = fixture(t)
  run(['install'])
  fs.mkdirSync(at('.codex'))
  const previous = {
    type: 'command',
    statusMessage: 'Checking for execution experience to record',
    command: "jq -c 'apps/leprechaun/src/skills/capture-execution/SKILL.md'",
  }
  write('.codex/hooks.json', JSON.stringify({ hooks: { Stop: [{ hooks: [previous] }] } }))
  const originalManifest = read('leprechaun.yaml')

  run(['install', '--agent', 'codex'])

  const stops = JSON.parse(read('.codex/hooks.json')).hooks.Stop
  assert.equal(stops.length, 1)
  assert.equal(stops[0].hooks.length, 1)
  assert.doesNotMatch(stops[0].hooks[0].command, /apps\/leprechaun\/src/)
  assert.equal(read('leprechaun.yaml'), originalManifest)
})

test('Codex install fails before writing when hooks.json is invalid', t => {
  const { at, write, run, snapshot } = fixture(t)
  fs.mkdirSync(at('.codex'))
  write('.codex/hooks.json', 'malformed JSON')
  const before = snapshot()

  assert.match(run(['install', '--agent', 'codex'], 1), /Invalid \.codex\/hooks\.json/)
  assert.deepEqual(snapshot(), before)
})

test('directory lock coordinates readers and writers without creating a lock file', t => {
  const { target, run, snapshot } = fixture(t)
  run(['install'])
  const before = snapshot()
  const directory = fs.openSync(target, 'r')
  try {
    fsExt.flockSync(directory, 'ex')
    assert.throws(() => run(['check'], 0, 500), { code: 'ETIMEDOUT' })

    fsExt.flockSync(directory, 'sh')
    run(['check'])
    assert.throws(() => run(['update'], 0, 500), { code: 'ETIMEDOUT' })
  } finally {
    fs.closeSync(directory)
  }
  run(['update'])
  assert.deepEqual(snapshot(), before)
})

test('concurrent Pack installs preserve both selections', async t => {
  const { args, manifest, run } = fixture(t)
  run(['install'])
  await Promise.all([
    exec(process.execPath, args('install', '--pack', 'frontend'), { timeout: 5000 }),
    exec(process.execPath, args('install', '--pack', 'flutter'), { timeout: 5000 }),
  ])
  assert.deepEqual(manifest().packs.sort(), ['flutter', 'frontend'])
  run(['check'])
})
