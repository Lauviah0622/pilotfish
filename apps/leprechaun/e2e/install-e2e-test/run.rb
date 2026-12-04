require 'fileutils'
require 'json'
require 'tmpdir'
require 'yaml'

LEPRECHAUN = File.expand_path('../..', __dir__)
WORKFLOW = 'architecture-discussion'.freeze
PACK = 'order-intake'.freeze

def assert(condition, message)
  raise message unless condition
end

def snapshot(directory)
  assert(File.directory?(directory), "Missing directory #{directory}")
  Dir.glob('**/*', File::FNM_DOTMATCH, base: directory).sort.each_with_object({}) do |relative, entries|
    next if relative == '.' || relative.split('/').first == '.git'

    path = File.join(directory, relative)
    entries[relative] = if File.symlink?(path)
      [:symlink, File.readlink(path)]
    elsif File.directory?(path)
      [:directory]
    else
      [:file, File.stat(path).mode, File.binread(path)]
    end
  end
end

def initialize_repo(directory)
  assert(system('git', 'init', '-q', directory), "Could not initialize Git repo at #{directory}")
end

def run_session(work, target, name, sandbox, prompt)
  events = File.join(work, "#{name}.jsonl")
  errors = File.join(work, "#{name}.stderr.log")
  answer = File.join(work, "#{name}.answer.md")

  puts "Running #{name} session (#{sandbox})"
  command = ['codex', '-a', 'never', 'exec', '--ignore-user-config', '--ephemeral', '--json',
             '--cd', target, '--sandbox', sandbox, '--output-last-message', answer, prompt]
  assert(system(*command, in: File::NULL, out: events, err: errors),
         "#{name} session failed. See #{events} and #{errors}")

  records = File.foreach(events).map { |line| JSON.parse(line) }
  thread = records.find { |record| record['type'] == 'thread.started' }
  assert(thread && thread['thread_id'] && records.any? { |record| record['type'] == 'turn.completed' },
         "#{name} session did not complete. See #{events}")
  [thread.fetch('thread_id'), records, File.read(answer)]
end

def verify_install(target, source, original)
  manifest = YAML.safe_load(File.read(File.join(target, 'leprechaun.yaml')))
  assert(manifest.dig('framework', 'path') == '.leprechaun', 'Manifest framework path differs from .leprechaun')
  assert(manifest['workflows'] == [WORKFLOW], 'Manifest workflow selection differs from the request')
  assert(manifest['packs'] == [PACK], 'Manifest pack selection differs from the request')

  framework = File.join(target, '.leprechaun')
  assert(snapshot(framework) == snapshot(File.join(source, 'src')), 'Installed framework differs from the staged source')
  assert(File.file?(File.join(framework, 'workflows', "#{WORKFLOW}.md")), 'Manifest workflow does not resolve')
  pack = YAML.safe_load(File.read(File.join(framework, 'packs', "#{PACK}.yaml")))
  assert(pack['id'] == PACK, 'Manifest pack does not resolve to the requested pack ID')
  skills = pack.fetch('dependencies').fetch('skills')
  skills.each do |skill|
    assert(File.file?(File.join(framework, 'skills', skill, 'SKILL.md')), "Pack skill #{skill} does not resolve")
  end

  instructions = File.read(File.join(target, 'AGENTS.md'))
  assert(instructions.include?(original.fetch('AGENTS.md').last.strip), 'Original AGENTS.md instructions were changed')
  assert(instructions.scan(/^##\s+Leprechaun\s*$/i).size == 1 && instructions.include?('leprechaun.yaml'),
         'AGENTS.md must include one Leprechaun section pointing to leprechaun.yaml')
  installed = snapshot(target)
  original.reject { |path| path == 'AGENTS.md' }.each do |path, value|
    assert(installed[path] == value, "Installation changed the fixture at #{path}")
  end
end

def verify_workflow(records, answer)
  output = records.filter_map do |record|
    item = record['item']
    if record['type'] == 'item.completed' && item && item['type'] == 'command_execution' && item['exit_code'] == 0
      item['aggregated_output']
    end
  end.join("\n")

  {
    'workflow' => '# Architecture Discussion',
    'pack' => 'Provides architecture guidance for the order intake fixture.',
    'skill' => 'Treat event names as keys in the binding table.'
  }.each do |resource, excerpt|
    assert(output.include?(excerpt), "Fresh session did not show a successful read of the #{resource}")
  end

  %w[app/orders.js app/event-bindings.js app/review-queue.js].each do |path|
    assert(answer.match?(/#{Regexp.escape(path)}(?::|#L)\d+/), "Answer did not cite #{path} with a line number")
  end
  assert(answer.include?('enqueueForReview') && answer.match?(/review queue/i),
         'Answer did not explain how enqueueForReview handles the event')
end

work = Dir.mktmpdir('leprechaun-install-e2e-')
puts "Run artifacts at #{work}"

begin
  staged_repo = File.join(work, 'pilotfish')
  source = File.join(staged_repo, 'apps', 'leprechaun')
  FileUtils.mkdir_p(source)
  FileUtils.cp(File.join(LEPRECHAUN, 'INSTALL.md'), source)
  FileUtils.cp_r(File.join(LEPRECHAUN, 'src'), source)
  FileUtils.cp_r(File.join(__dir__, 'source-overlay', '.'), File.join(source, 'src'))
  initialize_repo(staged_repo)
  assert(system('git', '-C', staged_repo, 'add', '--', 'apps/leprechaun'), 'Could not stage the framework snapshot')
  assert(system('git', '-C', staged_repo, '-c', 'user.name=Leprechaun E2E', '-c', 'user.email=e2e@example.invalid',
                '-c', 'core.hooksPath=/dev/null', 'commit', '-q', '--no-gpg-sign', '-m', 'Stage the test framework'),
         'Could not commit the framework snapshot')

  target = File.join(work, 'target')
  FileUtils.cp_r(File.join(__dir__, 'fixture'), target)
  initialize_repo(target)
  original = snapshot(target)

  install_prompt = <<~PROMPT
    Read #{File.join(source, 'INSTALL.md')} and follow it to install Leprechaun in this repository with `#{WORKFLOW}` and the `#{PACK}` pack enabled.
    This session handles installation and its file checks. A separate session will verify workflow behavior after you finish.
  PROMPT
  installer, = run_session(work, target, 'install', 'workspace-write', install_prompt)
  verify_install(target, source, original)
  puts 'Installation checks passed'

  installed = snapshot(target)
  question = 'When an order is created, which handler receives the event and what does it do? Trace the flow through the implementation.'
  reader, records, answer = run_session(work, target, 'architecture', 'read-only', question)
  assert(installer != reader, 'Architecture verification must use a fresh session')
  assert(snapshot(target) == installed, 'The read-only architecture session changed the target repository')
  verify_workflow(records, answer)
  puts 'Architecture workflow and pack checks passed'
rescue StandardError => error
  abort "FAIL: #{error.message}\nArtifacts: #{work}"
end
