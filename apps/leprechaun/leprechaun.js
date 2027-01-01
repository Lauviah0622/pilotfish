import { spawnSync } from 'node:child_process'
import { randomUUID } from 'node:crypto'
import * as fs from 'node:fs'
import path from 'node:path'
import { isDeepStrictEqual, parseArgs } from 'node:util'
import { createRequire } from 'node:module'
import { isMap, isSeq, parseDocument, stringify } from 'yaml'

class InstallationError extends Error {}

function yamlDocument(contents) {
  const document = parseDocument(contents, { merge: true })
  if (document.errors.length) throw document.errors[0]
  return document
}

function isMapping(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function lstat(filename) {
  return fs.lstatSync(filename, { throwIfNoEntry: false })
}

function isFile(filename) {
  return fs.statSync(filename, { throwIfNoEntry: false })?.isFile() ?? false
}

function readIfPresent(filename, encoding) {
  try {
    return fs.readFileSync(filename, encoding)
  } catch (error) {
    if (error.code === 'ENOENT') return undefined
    throw error
  }
}

function list(value, name) {
  if (!Array.isArray(value)) throw new InstallationError(name + ' must be a YAML list')
  return value
}

function resourceId(value) {
  if (typeof value !== 'string' || !/^[a-zA-Z0-9][a-zA-Z0-9_-]*$/.test(value)) {
    throw new InstallationError('Invalid resource ID: ' + JSON.stringify(value))
  }
  return value
}

class Manifest {
  constructor(contents) {
    this.contents = contents
    const document = yamlDocument(contents)
    this.root = document.contents
    if (!isMap(this.root)) throw new InstallationError('leprechaun.yaml must contain one YAML mapping')
    this.data = document.toJS()
  }

  static create(data) {
    return new Manifest('---\n' + stringify(data, { indentSeq: false }))
  }

  get newline() {
    return this.contents.includes('\r\n') ? '\r\n' : '\n'
  }

  lineStart(offset) {
    const start = offset === 0 ? 0 : this.contents.lastIndexOf('\n', offset - 1) + 1
    return start === 0 && this.contents.startsWith('\uFEFF') ? 1 : start
  }

  insert(offset, text) {
    return new Manifest(this.contents.slice(0, offset) + text + this.contents.slice(offset))
  }

  withDefaults(defaults) {
    const missing = Object.entries(defaults).filter(([key]) => !Object.hasOwn(this.data, key))
    if (!missing.length) return this

    if (this.root.flow) {
      const fields = missing.map(([key, value]) => key + ': ' + JSON.stringify(value))
      return this.insert(this.root.range[0] + 1, fields.join(', ') + (this.root.items.length ? ', ' : ''))
    }

    const keyOffset = this.root.range[0]
    const lineStart = this.lineStart(keyOffset)
    const indentation = this.contents.slice(lineStart, keyOffset).match(/^ */)[0]
    const fields = stringify(Object.fromEntries(missing), { indentSeq: false }).trimEnd().split('\n')
    return this.insert(lineStart, fields.map(line => indentation + line + this.newline).join(''))
  }

  withPacks(ids) {
    const added = ids.filter(id => !this.data.packs.includes(id))
    if (!added.length) return this

    const sequence = this.root.get('packs', true)
    if (!isSeq(sequence)) throw new InstallationError('Use a YAML sequence for packs before adding a Pack')

    const entries = added.map(id => JSON.stringify(id))
    if (sequence.flow) {
      const last = sequence.items.at(-1)
      const offset = last ? last.range[1] : sequence.range[1] - 1
      return this.insert(offset, (last ? ', ' : '') + entries.join(', '))
    }

    const line = this.lineStart(sequence.range[0])
    const indentation = this.contents.slice(line, sequence.range[0])
    return this.insert(line, entries.map(id => indentation + '- ' + id + this.newline).join(''))
  }
}

const hookStatus = 'Leprechaun: checking for execution experience to record'
const hookCommand = String.raw`jq -c 'if .stop_hook_active == false then {decision: "block", reason: "Read leprechaun.yaml at the target repository root. If capture-execution is enabled in skills, read and follow skills/capture-execution/SKILL.md under framework.path. Evaluate the work just completed and save a log only for a noteworthy observation. Session ID: \(.session_id // "unknown"). Turn ID: \(.turn_id // "unknown")."} else {} end'`

function isManagedHook(entry) {
  if (entry?.type !== 'command') return false
  return entry.statusMessage === hookStatus ||
    (entry.statusMessage === 'Checking for execution experience to record' &&
      String(entry.command).includes('apps/leprechaun/src/skills/capture-execution/SKILL.md'))
}

function installCodexHook(contents) {
  let config
  try {
    config = contents === undefined ? {} : JSON.parse(contents)
  } catch (error) {
    throw new InstallationError('Invalid .codex/hooks.json: ' + error.message)
  }

  if (isMapping(config) && !Object.hasOwn(config, 'hooks')) config.hooks = {}
  const hooks = config?.hooks
  if (isMapping(hooks) && !Object.hasOwn(hooks, 'Stop')) hooks.Stop = []

  const stops = hooks?.Stop
  if (!isMapping(hooks) || !Array.isArray(stops) ||
      !stops.every(group => isMapping(group) && Array.isArray(group.hooks))) {
    throw new InstallationError('.codex/hooks.json must contain a hooks mapping with valid Stop groups')
  }

  const handler = { type: 'command', command: hookCommand, timeout: 5, statusMessage: hookStatus }
  for (const group of stops) {
    if (Object.hasOwn(group, 'matcher')) continue

    const index = group.hooks.findIndex(isManagedHook)
    if (index === -1) continue
    if (isDeepStrictEqual(group.hooks[index], handler)) return contents

    group.hooks[index] = handler
    return JSON.stringify(config, null, 2) + '\n'
  }
  stops.push({ hooks: [handler] })
  return JSON.stringify(config, null, 2) + '\n'
}

const entryPoint = [
  "## Leprechaun",
  "",
  "Read `leprechaun.yaml` and open the enabled workflow that applies to the task. Follow the repository's existing instructions for tests, commits, and deliverables.",
  "",
  "Use the manifest's `skills` list to discover task-relevant skills, including standalone skills. Open each relevant skill at `skills/<id>/SKILL.md` under `framework.path`. Read skills linked by the workflow and look up any enabled packs relevant to the task. If a referenced skill is unavailable, use the repository's existing methods and the workflow's templates where applicable. Check that referenced tools are available before relying on them. Report missing capabilities that affect the task.",
  "",
].join('\n')

function write(filename, contents) {
  const bytes = Buffer.isBuffer(contents) ? contents : Buffer.from(contents)
  const existing = lstat(filename)
  if (existing?.isFile() && fs.readFileSync(filename).equals(bytes)) return

  const directory = path.dirname(filename)
  fs.mkdirSync(directory, { recursive: true })
  const mode = existing ? existing.mode & 0o777 : 0o666 & ~process.umask()
  const temporary = path.join(directory, '.leprechaun-' + randomUUID())
  const fd = fs.openSync(temporary, 'wx', 0o600)
  try {
    try {
      fs.writeFileSync(fd, bytes)
      fs.fchmodSync(fd, mode)
    } finally {
      fs.closeSync(fd)
    }
    fs.renameSync(temporary, filename)
  } finally {
    fs.rmSync(temporary, { force: true })
  }
}

function addEntryPoint(filename) {
  const instructions = readIfPresent(filename) ?? Buffer.alloc(0)
  const text = instructions.toString('utf8')
  if (/^\s*#{1,6}[ \t]+Leprechaun[ \t]*$/m.test(text)) return

  let separator = ''
  if (text && !text.endsWith('\n\n')) separator = text.endsWith('\n') ? '\n' : '\n\n'
  write(filename, Buffer.concat([instructions, Buffer.from(separator + entryPoint)]))
}

function names(directory) {
  try {
    return fs.readdirSync(directory).sort()
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') return []
    throw error
  }
}

function contains(directory, filename) {
  const relative = path.relative(directory, filename)
  return relative !== '..' && !relative.startsWith('..' + path.sep) && !path.isAbsolute(relative)
}

class Installation {
  constructor(target, source) {
    this.target = fs.realpathSync(target)
    this.source = source
    this.manifestPath = path.join(this.target, 'leprechaun.yaml')
  }

  run(command, options) {
    const directory = fs.openSync(this.target, fs.constants.O_RDONLY | fs.constants.O_DIRECTORY)
    try {
      // Only the legacy installer needs a native directory lock.
      const fsExt = createRequire(import.meta.url)('fs-ext')
      fsExt.flockSync(directory, command === 'check' ? 'sh' : 'ex')
      const contents = readIfPresent(this.manifestPath, 'utf8')
      this.manifest = contents === undefined ? undefined : new Manifest(contents)

      if (command === 'install') this.install(options)
      if (command === 'update') this.update()
      if (command === 'check') this.verify(this.existingManifest(), new Map())
    } finally {
      fs.closeSync(directory)
    }
  }

  install(options) {
    const packs = [...new Set(options.pack)]
    const codexHook = options.agent === 'codex'
    if (this.manifest) {
      if ((!packs.length && !codexHook) || options.skill || options.workflow) {
        throw new InstallationError('Use update to refresh resources, or install --pack ID or --agent codex to add integrations')
      }

      this.configureFramework(this.manifest)
      list(this.manifest.data.packs, 'packs')
      const missing = packs.filter(id => !isFile(path.join(this.framework, 'packs', resourceId(id) + '.yaml')))
      const files = this.packFiles(missing)
      this.apply(this.manifest.withPacks(packs), files, { codexHook })
      return
    }

    const manifest = Manifest.create({
      framework: { path: '.leprechaun' },
      packs,
      skills: options.skill ?? this.bundledSkills(),
      workflows: options.workflow ?? this.bundledWorkflows(),
    })
    this.configureFramework(manifest)
    const files = new Map([...this.baseFiles(), ...this.packFiles(packs)])
    this.apply(manifest, files, { entry: true, codexHook })
  }

  update() {
    const original = this.existingManifest()
    const defaults = {}
    if (!Object.hasOwn(original.data, 'packs')) defaults.packs = []
    if (!Object.hasOwn(original.data, 'skills')) defaults.skills = this.bundledSkills()
    if (!Object.hasOwn(original.data, 'workflows')) defaults.workflows = this.bundledWorkflows()
    const manifest = original.withDefaults(defaults)
    this.configureFramework(manifest)

    const installed = names(path.join(this.framework, 'packs')).filter(file => !file.startsWith('.') && file.endsWith('.yaml'))
    const sourceBacked = []
    const local = []
    for (const file of installed) {
      const ids = isFile(path.join(this.source, 'packs', file)) ? sourceBacked : local
      ids.push(path.basename(file, '.yaml'))
    }
    if (local.length) console.error('Pack definitions with no source counterpart: ' + local.join(', '))

    const files = new Map([...this.baseFiles(), ...this.packFiles(sourceBacked)])
    this.apply(manifest, files, { verifyPacks: sourceBacked })
  }

  existingManifest() {
    if (!this.manifest) throw new InstallationError('leprechaun.yaml is missing. Run install first')
    return this.manifest
  }

  bundledSkills() {
    const directory = path.join(this.source, 'skills')
    return names(directory).filter(id => !id.startsWith('.') && isFile(path.join(directory, id, 'SKILL.md')))
  }

  bundledWorkflows() {
    return names(path.join(this.source, 'workflows'))
      .filter(file => !file.startsWith('.') && file.endsWith('.md') && file !== 'README.md')
      .map(file => path.basename(file, '.md'))
  }

  configureFramework(manifest) {
    const relative = manifest.data.framework?.path
    if (typeof relative !== 'string' || !relative || path.isAbsolute(relative) || relative.split('/').includes('..')) {
      throw new InstallationError('framework.path must be a directory relative to the target repository')
    }

    this.framework = path.resolve(this.target, relative)
    this.ensureDestination(this.framework, true)
  }

  baseFiles() {
    const files = new Map()
    const visit = relative => {
      if (lstat(path.join(this.source, relative))?.isDirectory()) {
        for (const name of fs.readdirSync(path.join(this.source, relative)).sort()) visit(path.join(relative, name))
      } else {
        files.set(relative, this.sourceFile(relative))
      }
    }
    for (const directory of ['workflows', 'skills', 'assets', 'registry']) visit(directory)
    files.set('packs/README.md', this.sourceFile('packs/README.md'))
    return files
  }

  packFiles(ids) {
    return new Map(ids.map(id => {
      const relative = 'packs/' + resourceId(id) + '.yaml'
      return [relative, this.sourceFile(relative)]
    }))
  }

  sourceFile(relative) {
    const filename = path.join(this.source, relative)
    if (!lstat(filename)?.isFile()) throw new InstallationError('Missing source file: ' + filename)
    return filename
  }

  verify(manifest, files, extraPacks = []) {
    this.configureFramework(manifest)
    const { workflows, skills, packs } = manifest.data
    for (const id of list(workflows, 'workflows')) this.resolve(files, 'workflows/' + resourceId(id) + '.md', 'Manifest')
    for (const id of list(skills, 'skills')) this.resolve(files, 'skills/' + resourceId(id) + '/SKILL.md', 'Manifest')

    for (const id of new Set([...list(packs, 'packs'), ...extraPacks])) {
      const relative = 'packs/' + resourceId(id) + '.yaml'
      const filename = this.resolve(files, relative, 'Manifest')
      const definition = yamlDocument(fs.readFileSync(filename, 'utf8')).toJS()
      if (!isMapping(definition) || definition.id !== id) throw new InstallationError(relative + ' must declare id ' + id)

      const dependencies = Object.hasOwn(definition, 'dependencies') ? definition.dependencies : {}
      if (!isMapping(dependencies)) throw new InstallationError(relative + ' dependencies must be a mapping')

      const registry = Object.hasOwn(dependencies, 'registry') ? dependencies.registry : []
      const packSkills = Object.hasOwn(dependencies, 'skills') ? dependencies.skills : []
      for (const entry of list(registry, id + ' Registry dependencies')) {
        if (!isMapping(entry)) throw new InstallationError(id + ' Registry dependency must have an id')
        this.resolve(files, 'registry/' + resourceId(entry.id) + '.yaml', 'Pack ' + id)
      }
      for (const skill of list(packSkills, id + ' Skill dependencies')) {
        this.resolve(files, 'skills/' + resourceId(skill) + '/SKILL.md', 'Pack ' + id)
      }
    }
  }

  resolve(files, relative, owner) {
    const filename = files.get(relative) ?? path.join(this.framework, relative)
    if (!isFile(filename)) throw new InstallationError(owner + ' references missing file: ' + relative)
    return filename
  }

  apply(manifest, files, { entry = false, verifyPacks = [], codexHook = false } = {}) {
    if (contains(this.source, this.framework) || contains(this.framework, this.source)) {
      throw new InstallationError('Source and target framework directories must not overlap')
    }

    this.verify(manifest, files, verifyPacks)
    for (const relative of files.keys()) this.ensureDestination(path.join(this.framework, relative))
    this.ensureDestination(this.manifestPath)
    const agents = path.join(this.target, 'AGENTS.md')
    if (entry) this.ensureDestination(agents)

    const hookPath = path.join(this.target, '.codex', 'hooks.json')
    let hookContents
    if (codexHook) {
      this.ensureDestination(hookPath)
      hookContents = installCodexHook(readIfPresent(hookPath, 'utf8'))
    }

    for (const [relative, source] of files) write(path.join(this.framework, relative), fs.readFileSync(source))
    if (entry) addEntryPoint(agents)
    if (manifest.contents !== this.manifest?.contents) write(this.manifestPath, manifest.contents)
    if (codexHook) write(hookPath, hookContents)
  }

  ensureDestination(filename, directory = false) {
    for (let candidate = filename; candidate !== this.target; candidate = path.dirname(candidate)) {
      const current = lstat(candidate)
      if (current && !(directory ? current.isDirectory() : current.isFile())) {
        throw new InstallationError('Unexpected destination type: ' + candidate)
      }
      directory = true
    }
  }
}

const usage = 'Usage: node leprechaun.js {init|status|tasks|install|update|check} [options]'
const help = [
  usage,
  "  init            Interactive setup in current directory (no flags)",
  '  status          Show adopted methods, paths and TaskNotes availability',
  '  tasks           Run TaskNotes operations (tasks --help)',
  '  --target DIR    Target repository (default: current directory)',
  '  --source DIR    Source resource directory (default: adjacent src/)',
  '  --pack ID       Install a selected Pack (repeatable)',
  '  --agent AGENT   Register the target agent integration (codex)',
  '  --skill ID      Select a Skill at initial install (repeatable)',
  '  --workflow ID   Select a Workflow at initial install (repeatable)',
  '  -h, --help      Show this help',
].join('\n')

function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      target: { type: 'string', default: process.cwd() },
      source: { type: 'string', default: path.join(import.meta.dirname, 'src') },
      pack: { type: 'string', multiple: true, default: [] },
      agent: { type: 'string' },
      skill: { type: 'string', multiple: true },
      workflow: { type: 'string', multiple: true },
      help: { type: 'boolean', short: 'h' },
    },
  })

  if (values.help) {
    console.log(help)
    return
  }

  const [command] = positionals
  if (positionals.length !== 1 || !['install', 'update', 'check'].includes(command)) throw new InstallationError(usage)
  if (command !== 'install' && (values.pack.length || values.skill || values.workflow || values.agent !== undefined)) {
    throw new InstallationError('--pack, --skill, --workflow, and --agent require install')
  }
  if (values.agent !== undefined && values.agent !== 'codex') throw new InstallationError('Invalid agent: ' + values.agent)

  const source = command === 'check' ? undefined : fs.realpathSync(values.source)
  new Installation(values.target, source).run(command, values)
  console.log('Leprechaun ' + command + ' complete.')
}

function runTasks(args, inspect) {
  const script = path.join(import.meta.dirname, 'foundation/tasknotes/tasks.py')
  if (!isFile(script)) throw new Error('缺少 TaskNotes 工具，請重新安裝完整的 Leprechaun CLI。')
  const result = spawnSync('uv', ['run', script, ...args], {
    stdio: inspect ? ['ignore', 'pipe', 'inherit'] : 'inherit',
    encoding: 'utf8',
  })
  if (result.error?.code === 'ENOENT') throw new Error('找不到 uv，請安裝 uv 並加入 PATH。')
  if (result.error) throw result.error
  if (result.status !== 0) {
    throw new Error('TaskNotes 執行失敗。請依上方訊息檢查任務設定、Python 3.11+ 和 PyYAML 6。離線時可用 UV_PYTHON 指定已有依賴快取的 Python 版本。')
  }
  return result.stdout
}

async function adoptionCommand(command, args) {
  const { adoptedMethods } = await import('./init/plan.js')
  const { methods } = await import('./init/methods.js')
  const ids = adoptedMethods()
  if (command === 'tasks') {
    if (!ids.includes('tasks')) throw new Error('請先在專案根目錄執行 leprechaun init 並選用 Task Management。')
    runTasks(args, false)
    return
  }
  if (args.length) throw new Error('Usage: leprechaun status')
  console.log('已選方法 ' + (ids.join(', ') || '無，請執行 leprechaun init'))
  for (const id of ids) {
    console.log('  ' + methods.find(method => method.id === id).summary)
    const paths = ['docs/leprechaun/' + id + '.md', '.agents/skills/leprechaun-' + id + '/SKILL.md']
    for (const file of paths) {
      if (isFile(file)) console.log('  ' + file)
      else console.log('缺少 ' + file + '，請重跑 leprechaun init 檢查預覽。')
    }
  }
  for (const file of ['AGENTS.md', 'docs/leprechaun/local.md', 'docs/leprechaun/migration.md']) {
    if (ids.length && !isFile(file)) console.log('缺少 ' + file + '，請重跑 leprechaun init 檢查預覽。')
  }
  if (ids.includes('tasks')) {
    const { folder, archive, count } = JSON.parse(runTasks(['status'], true))
    console.log('TaskNotes 可用，任務 ' + folder + '，封存 ' + archive + '，共 ' + count + ' 筆。')
    console.log('查詢 leprechaun tasks list --all')
  }
}

try {
  if (['tasks', 'status'].includes(process.argv[2])) {
    await adoptionCommand(process.argv[2], process.argv.slice(3))
  } else if (process.argv[2] === 'init' && process.argv.length === 3) {
    const { run } = await import('./init/index.js')
    await run()
  } else {
    main()
  }
} catch (error) {
  console.error(error.message)
  process.exitCode = 1
}
