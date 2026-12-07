require 'fileutils'
require 'find'
require 'json'
require 'optparse'
require 'tempfile'
require 'yaml'

class InstallationError < StandardError; end

class Manifest
  def initialize(contents)
    @contents = contents
    @data = YAML.safe_load(contents, aliases: true)
    documents = YAML.parse_stream(contents).children
    @root = documents.first&.root
    unless documents.size == 1 && @data.is_a?(Hash) && @root.is_a?(Psych::Nodes::Mapping)
      raise InstallationError, 'leprechaun.yaml must contain one YAML mapping'
    end
  end

  def self.create(data)
    new(YAML.dump(data))
  end

  attr_reader :contents, :data

  def with_defaults(defaults)
    missing = defaults.reject { |key, _| data.key?(key) }
    return self if missing.empty?

    if @root.style == Psych::Nodes::Mapping::FLOW
      pairs = missing.map { |key, value| "#{key}: #{JSON.generate(value)}" }.join(', ')
      separator = @root.children.empty? ? '' : ', '
      return insert_at(@root.start_line, @root.start_column + 1, pairs + separator)
    end

    first_key = @root.children.first
    indentation = ' ' * first_key.start_column
    fields = YAML.dump(missing).lines.drop(1).map { |line| indentation + line.chomp + newline }.join
    insert_at(first_key.start_line, 0, fields)
  end

  def with_packs(ids)
    added = ids - data.fetch('packs')
    return self if added.empty?

    _, sequence = @root.children.each_slice(2).find { |key, _| key.value == 'packs' }
    unless sequence.is_a?(Psych::Nodes::Sequence)
      raise InstallationError, 'Use a YAML sequence for packs before adding a Pack'
    end

    if sequence.style == Psych::Nodes::Sequence::FLOW
      last = sequence.children.last
      line, column = last ? [last.end_line, last.end_column] : [sequence.end_line, sequence.end_column - 1]
      entries = added.map { |id| JSON.generate(id) }.join(', ')
      return insert_at(line, column, (last ? ', ' : '') + entries)
    end

    first = sequence.children.first
    indentation = contents.lines.fetch(first.start_line)[/\A */]
    entries = added.map { |id| "#{indentation}- #{JSON.generate(id)}#{newline}" }.join
    insert_at(first.start_line, 0, entries)
  end

  private

  def newline
    contents.include?("\r\n") ? "\r\n" : "\n"
  end

  def insert_at(line, column, text)
    offset = contents.lines.take(line).sum(&:length) + column
    self.class.new(contents.dup.insert(offset, text))
  end
end

class CodexStopHook
  STATUS = 'Leprechaun: checking for execution experience to record'.freeze
  COMMAND = <<~'SHELL'.strip.freeze
    jq -c 'if .stop_hook_active == false then {decision: "block", reason: "Read leprechaun.yaml at the target repository root. If capture-execution is enabled in skills, read and follow skills/capture-execution/SKILL.md under framework.path. Evaluate the work just completed and save a log only for a noteworthy observation. Session ID: \(.session_id // "unknown"). Turn ID: \(.turn_id // "unknown")."} else {} end'
  SHELL

  def self.install(contents)
    config = contents ? JSON.parse(contents) : {}
    hooks = config.fetch('hooks') { config['hooks'] = {} } if config.is_a?(Hash)
    stops = hooks.fetch('Stop') { hooks['Stop'] = [] } if hooks.is_a?(Hash)
    unless stops.is_a?(Array) && stops.all? { |group| group.is_a?(Hash) && group['hooks'].is_a?(Array) }
      raise InstallationError, '.codex/hooks.json must contain a hooks mapping with valid Stop groups'
    end

    handler = { 'type' => 'command', 'command' => COMMAND, 'timeout' => 5, 'statusMessage' => STATUS }
    stops.each do |group|
      next if group.key?('matcher')

      handlers = group.fetch('hooks')
      index = handlers.index { |entry| managed?(entry) }
      next unless index
      return contents if handlers[index] == handler

      handlers[index] = handler
      return JSON.pretty_generate(config) + "\n"
    end

    stops << { 'hooks' => [handler] }
    JSON.pretty_generate(config) + "\n"
  rescue JSON::ParserError => error
    raise InstallationError, "Invalid .codex/hooks.json: #{error.message}"
  end

  def self.managed?(entry)
    return false unless entry.is_a?(Hash) && entry['type'] == 'command'
    return true if entry['statusMessage'] == STATUS

    entry['statusMessage'] == 'Checking for execution experience to record' &&
      entry['command'].to_s.include?('apps/leprechaun/src/skills/capture-execution/SKILL.md')
  end
  private_class_method :managed?
end

class Installation
  ENTRY_POINT = <<~MARKDOWN.freeze
    ## Leprechaun

    Read `leprechaun.yaml` and open the enabled workflow that applies to the task. Follow the repository's existing instructions for tests, commits, and deliverables.

    Use the manifest's `skills` list to discover task-relevant skills, including standalone skills. Open each relevant skill at `skills/<id>/SKILL.md` under `framework.path`. Read skills linked by the workflow and look up any enabled packs relevant to the task. If a referenced skill is unavailable, use the repository's existing methods and the workflow's templates where applicable. Check that referenced tools are available before relying on them. Report missing capabilities that affect the task.
  MARKDOWN

  def initialize(target, source)
    @target = File.realpath(target)
    @source = source
    @manifest_path = File.join(@target, 'leprechaun.yaml')
  end

  def run(command, options)
    File.open(@target) do |directory|
      lock = command == 'check' ? File::LOCK_SH : File::LOCK_EX
      raise InstallationError, 'Could not lock the target directory' unless directory.flock(lock)

      @manifest = Manifest.new(File.read(@manifest_path, encoding: 'UTF-8')) if File.exist?(@manifest_path)
      case command
      when 'install' then install(options)
      when 'update' then update
      when 'check' then verify(@manifest || missing_manifest, {})
      end
    end
  end

  private

  def install(options)
    packs = options.fetch(:packs).uniq
    codex_hook = options[:agent] == 'codex'
    if @manifest
      if (packs.empty? && !codex_hook) || options[:skills] || options[:workflows]
        raise InstallationError, 'Use update to refresh resources, or install --pack ID or --agent codex to add integrations'
      end
      configure_framework(@manifest)
      list(@manifest.data['packs'], 'packs')
      missing = packs.reject { |id| File.file?(File.join(@framework, "packs/#{resource_id(id)}.yaml")) }
      files = pack_files(missing)
      manifest = @manifest.with_packs(packs)
      apply(manifest, files, codex_hook: codex_hook)
      return
    end

    manifest = Manifest.create({ 'framework' => { 'path' => '.leprechaun' },
                                 'packs' => packs,
                                 'skills' => options[:skills] || bundled_skills,
                                 'workflows' => options[:workflows] || bundled_workflows })
    configure_framework(manifest)
    apply(manifest, base_files.merge(pack_files(packs)), entry_point: true, codex_hook: codex_hook)
  end

  def update
    original = @manifest || missing_manifest
    defaults = {}
    defaults['packs'] = [] unless original.data.key?('packs')
    defaults['skills'] = bundled_skills unless original.data.key?('skills')
    defaults['workflows'] = bundled_workflows unless original.data.key?('workflows')
    manifest = original.with_defaults(defaults)
    configure_framework(manifest)

    installed = Dir.glob('packs/*.yaml', base: @framework).map { |file| File.basename(file, '.yaml') }.sort
    installed, local = installed.partition { |id| File.file?(File.join(@source, 'packs', "#{id}.yaml")) }
    warn "Pack definitions with no source counterpart: #{local.join(', ')}" unless local.empty?
    packs = pack_files(installed)
    apply(manifest, base_files.merge(packs), verify_packs: installed)
  end

  def missing_manifest
    raise InstallationError, 'leprechaun.yaml is missing. Run install first'
  end

  def bundled_skills
    Dir.glob('skills/*/SKILL.md', base: @source).map { |file| File.basename(File.dirname(file)) }.sort
  end

  def bundled_workflows
    Dir.glob('workflows/*.md', base: @source).reject { |file| file == 'workflows/README.md' }
       .map { |file| File.basename(file, '.md') }.sort
  end

  def configure_framework(manifest)
    framework = manifest.data['framework']
    path = framework['path'] if framework.is_a?(Hash)
    unless path.is_a?(String) && !path.empty? && !path.start_with?('/') && !path.split('/').include?('..')
      raise InstallationError, 'framework.path must be a directory relative to the target repository'
    end

    @framework = File.expand_path(path, @target)
    ensure_destination(@framework, directory: true)
  end

  def base_files
    files = {}
    %w[workflows skills assets registry].each do |directory|
      root = File.join(@source, directory)
      Find.find(root) do |file|
        next if File.directory?(file) && !File.symlink?(file)
        relative = file.delete_prefix("#{@source}/")
        files[relative] = source_file(relative)
      end
    end
    files.merge('packs/README.md' => source_file('packs/README.md'))
  end

  def pack_files(ids)
    ids.to_h do |id|
      relative = "packs/#{resource_id(id)}.yaml"
      [relative, source_file(relative)]
    end
  end

  def source_file(relative)
    path = File.join(@source, relative)
    unless File.file?(path) && !File.symlink?(path)
      raise InstallationError, "Missing source file: #{path}"
    end
    path
  end

  def resource_id(value)
    return value if value.is_a?(String) && value.match?(/\A[a-zA-Z0-9][a-zA-Z0-9_-]*\z/)

    raise InstallationError, "Invalid resource ID: #{value.inspect}"
  end

  def list(value, name)
    raise InstallationError, "#{name} must be a YAML list" unless value.is_a?(Array)

    value
  end

  def verify(manifest, files, extra_packs = [])
    configure_framework(manifest)
    list(manifest.data['workflows'], 'workflows').each do |id|
      resolve(files, "workflows/#{resource_id(id)}.md", 'Manifest')
    end
    list(manifest.data['skills'], 'skills').each do |id|
      resolve(files, "skills/#{resource_id(id)}/SKILL.md", 'Manifest')
    end
    packs = list(manifest.data['packs'], 'packs') | extra_packs
    packs.each do |id|
      relative = "packs/#{resource_id(id)}.yaml"
      definition = YAML.safe_load(File.read(resolve(files, relative, 'Manifest'), encoding: 'UTF-8'))
      unless definition.is_a?(Hash) && definition['id'] == id
        raise InstallationError, "#{relative} must declare id #{id}"
      end

      dependencies = definition.fetch('dependencies', {})
      raise InstallationError, "#{relative} dependencies must be a mapping" unless dependencies.is_a?(Hash)

      list(dependencies.fetch('registry', []), "#{id} Registry dependencies").each do |entry|
        raise InstallationError, "#{id} Registry dependency must have an id" unless entry.is_a?(Hash)

        resolve(files, "registry/#{resource_id(entry['id'])}.yaml", "Pack #{id}")
      end
      list(dependencies.fetch('skills', []), "#{id} Skill dependencies").each do |skill|
        resolve(files, "skills/#{resource_id(skill)}/SKILL.md", "Pack #{id}")
      end
    end
  end

  def resolve(files, relative, owner)
    path = files.fetch(relative) { File.join(@framework, relative) }
    raise InstallationError, "#{owner} references missing file: #{relative}" unless File.file?(path)

    path
  end

  def apply(manifest, files, entry_point: false, verify_packs: [], codex_hook: false)
    if @framework == @source || @framework.start_with?("#{@source}/") || @source.start_with?("#{@framework}/")
      raise InstallationError, 'Source and target framework directories must not overlap'
    end
    verify(manifest, files, verify_packs)
    files.each_key { |relative| ensure_destination(File.join(@framework, relative)) }
    ensure_destination(@manifest_path)
    agents = File.join(@target, 'AGENTS.md')
    ensure_destination(agents) if entry_point
    if codex_hook
      hook_path = File.join(@target, '.codex', 'hooks.json')
      ensure_destination(hook_path)
      existing_hook = File.binread(hook_path) if File.file?(hook_path)
      hook_contents = CodexStopHook.install(existing_hook)
    end

    files.each { |relative, source| write(File.join(@framework, relative), File.binread(source)) }
    add_entry_point(agents) if entry_point
    write(@manifest_path, manifest.contents) if !@manifest || manifest.contents != @manifest.contents
    write(hook_path, hook_contents) if codex_hook
  end

  def ensure_destination(path, directory: false)
    candidate = path
    until candidate == @target
      if File.symlink?(candidate) || (File.exist?(candidate) && !(directory ? File.directory?(candidate) : File.file?(candidate)))
        raise InstallationError, "Unexpected destination type: #{candidate}"
      end
      candidate = File.dirname(candidate)
      directory = true
    end
  end

  def add_entry_point(path)
    instructions = File.exist?(path) ? File.binread(path) : ''
    return if instructions.match?(/^\s*\#{1,6}[ \t]+Leprechaun[ \t]*$/)

    separator = instructions.empty? || instructions.end_with?("\n\n") ? '' : "\n"
    separator += "\n" unless instructions.empty? || instructions.end_with?("\n")
    write(path, instructions + separator + ENTRY_POINT)
  end

  def write(path, contents)
    return if File.file?(path) && File.binread(path) == contents.b

    FileUtils.mkdir_p(File.dirname(path))
    mode = File.exist?(path) ? File.stat(path).mode & 0o777 : 0o666 & ~File.umask
    Tempfile.create('.leprechaun-', File.dirname(path), binmode: true) do |temporary|
      temporary.write(contents)
      temporary.chmod(mode)
      temporary.close
      File.rename(temporary.path, path)
    end
  end
end

options = { target: Dir.pwd, source: File.join(__dir__, 'src'), packs: [] }
parser = OptionParser.new do |cli|
  cli.banner = 'Usage: ruby leprechaun.rb {install|update|check} [options]'
  cli.on('--target DIR', 'Target repository (default: current directory)') { |path| options[:target] = path }
  cli.on('--source DIR', 'Source resource directory (default: adjacent src/)') { |path| options[:source] = path }
  cli.on('--pack ID', 'Install a selected Pack (repeatable)') { |id| options[:packs] << id }
  cli.on('--agent AGENT', ['codex'], 'Register the target agent integration (codex)') { |agent| options[:agent] = agent }
  cli.on('--skill ID', 'Select a Skill at initial install (repeatable)') { |id| (options[:skills] ||= []) << id }
  cli.on('--workflow ID', 'Select a Workflow at initial install (repeatable)') { |id| (options[:workflows] ||= []) << id }
  cli.on('-h', '--help', 'Show this help') { puts cli; exit }
end

begin
  parser.parse!
  command = ARGV.shift
  unless %w[install update check].include?(command) && ARGV.empty?
    raise OptionParser::InvalidArgument, parser.banner
  end
  if command != 'install' && (options[:packs].any? || options[:skills] || options[:workflows] || options[:agent])
    raise OptionParser::InvalidArgument, '--pack, --skill, --workflow, and --agent require install'
  end

  source = command == 'check' ? nil : File.realpath(options[:source])
  Installation.new(options[:target], source).run(command, options)
  puts "Leprechaun #{command} complete."
rescue InstallationError, OptionParser::ParseError, Psych::Exception, SystemCallError => error
  warn error.message
  exit 1
end
