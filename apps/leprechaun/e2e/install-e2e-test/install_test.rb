require 'fileutils'
require 'json'
require 'minitest/autorun'
require 'open3'
require 'tmpdir'
require 'yaml'

class LeprechaunInstallTest < Minitest::Test
  APP = File.expand_path('../..', __dir__)

  def setup
    @workspace = Dir.mktmpdir('leprechaun-test-')
    @target = File.join(@workspace, 'target')
    @source = File.join(@workspace, 'src')
    FileUtils.mkdir(@target)
    FileUtils.cp_r(File.join(APP, 'src'), @source)
  end

  def teardown
    FileUtils.remove_entry(@workspace)
  end

  def test_fresh_install_and_add_pack
    write('AGENTS.md', "# Fixture\n\nPreserve this instruction.\n")
    run_cli('install')

    assert_match(/Preserve this instruction\.\n\n## Leprechaun/, read('AGENTS.md'))
    assert_includes read('AGENTS.md'), 'leprechaun.yaml'
    assert_equal [], manifest.fetch('packs')
    assert_equal %w[capture-execution compose-response verify-acceptance], manifest.fetch('skills')
    assert_equal %w[architecture-discussion bug-fix feature-development repository-understanding], manifest.fetch('workflows')
    assert_equal ['README.md'], Dir.children(target('.leprechaun/packs'))
    refute File.exist?(target('.codex/hooks.json'))
    original = manifest

    run_cli('install', '--pack', 'frontend')
    run_cli('install', '--pack', 'frontend')

    assert_equal original.merge('packs' => ['frontend']), manifest
    assert_equal %w[README.md frontend.yaml], Dir.children(target('.leprechaun/packs')).sort
    before = snapshot
    run_cli('check')
    assert_equal before, snapshot
  end

  def test_update_overwrites_resources_and_preserves_the_manifest
    run_cli('install', '--pack', 'frontend', '--workflow', 'bug-fix', '--skill', 'compose-response')
    File.rename(target('.leprechaun'), target('project-framework'))
    original = read('leprechaun.yaml').sub('.leprechaun', 'project-framework') + "# Local preference\nowner: Local\n"
    write('leprechaun.yaml', original)

    resources = %w[workflows/bug-fix.md skills/compose-response/SKILL.md registry/chrome-devtools.yaml
                   registry/ast-grep.yaml packs/frontend.yaml packs/flutter.yaml assets/acceptance.md]
    resources.each { |file| write("project-framework/#{file}", "Local edit\n") }
    File.write(File.join(@source, 'workflows/new-workflow.md'), "# New workflow\n")
    FileUtils.mkdir_p(File.join(@source, 'skills/new-skill/assets'))
    File.write(File.join(@source, 'skills/new-skill/SKILL.md'), "# New skill\n")
    File.write(File.join(@source, 'skills/new-skill/assets/.example'), 'Bundled support file')
    File.write(File.join(@source, 'registry/new-tool.yaml'), "id: new-tool\n")
    File.write(File.join(@source, 'packs/frontend.yaml'), <<~YAML)
      id: frontend
      dependencies:
        registry:
          - id: new-tool
        skills: [new-skill]
    YAML
    FileUtils.mkdir_p(target('project-framework/logs'))
    write('project-framework/logs/local.md', 'Project log')

    run_cli('update')
    run_cli('check')

    assert_equal original, read('leprechaun.yaml')
    assert_equal 'Project log', read('project-framework/logs/local.md')
    assert_equal %w[README.md flutter.yaml frontend.yaml], Dir.children(target('project-framework/packs')).sort
    resources.concat(%w[workflows/new-workflow.md skills/new-skill/SKILL.md skills/new-skill/assets/.example registry/new-tool.yaml])
    resources.each do |file|
      assert_equal File.binread(File.join(@source, file)), read("project-framework/#{file}"), file
    end
    before = snapshot
    run_cli('update')
    assert_equal before, snapshot
  end

  def test_update_only_adds_missing_fields_to_a_legacy_manifest
    run_cli('install', '--pack', 'frontend')
    legacy = "---\r\n# Preserve this comment\r\nframework: { path: .leprechaun }\r\npacks: [frontend] # keep\r\nworkflows: []\r\n...\r\n"
    write('leprechaun.yaml', legacy)

    run_cli('update')

    addition = "skills:\r\n- capture-execution\r\n- compose-response\r\n- verify-acceptance\r\n"
    assert_equal legacy.sub('framework:', addition + 'framework:'), read('leprechaun.yaml')
    assert_equal [], manifest.fetch('workflows')
    assert_equal ['frontend'], manifest.fetch('packs')
  end

  def test_update_accepts_a_flow_mapping_manifest
    run_cli('install')
    write('leprechaun.yaml', "{framework: {path: .leprechaun}, packs: [], workflows: []} # keep\n")

    run_cli('update')

    assert_equal "{skills: [\"capture-execution\",\"compose-response\",\"verify-acceptance\"], " \
                 "framework: {path: .leprechaun}, packs: [], workflows: []} # keep\n", read('leprechaun.yaml')
  end

  def test_missing_pack_dependencies_fail_before_writing
    File.write(File.join(@source, 'packs/broken.yaml'), <<~YAML)
      id: broken
      dependencies:
        skills: [missing-skill]
    YAML
    write('AGENTS.md', 'Local instructions')
    before = snapshot
    error = run_cli('install', '--pack', 'broken', success: false)
    assert_includes error, 'Pack broken references missing file: skills/missing-skill/SKILL.md'
    assert_equal before, snapshot

    run_cli('install', '--pack', 'frontend')
    FileUtils.rm(target('.leprechaun/registry/chrome-devtools.yaml'))
    before = snapshot
    error = run_cli('check', success: false)
    assert_includes error, 'Pack frontend references missing file: registry/chrome-devtools.yaml'
    assert_equal before, snapshot
  end

  def test_update_requires_an_existing_manifest
    assert_includes run_cli('update', success: false), 'leprechaun.yaml is missing'
    assert_empty Dir.children(@target)
  end

  def test_codex_install_preserves_other_hooks_and_is_idempotent
    existing = {
      'description' => 'Project hooks',
      'hooks' => {
        'SessionStart' => [{ 'hooks' => [{ 'type' => 'command', 'command' => 'echo starting' }] }],
        'Stop' => [{ 'hooks' => [{ 'type' => 'command', 'command' => 'echo stopped' }] }]
      }
    }
    FileUtils.mkdir(target('.codex'))
    write('.codex/hooks.json', JSON.generate(existing))

    run_cli('install', '--agent', 'codex')

    installed = JSON.parse(read('.codex/hooks.json'))
    assert_equal existing['description'], installed['description']
    assert_equal existing['hooks']['SessionStart'], installed['hooks']['SessionStart']
    stop_groups = installed['hooks']['Stop']
    assert_equal existing['hooks']['Stop'], stop_groups.first(1)
    assert_equal 2, stop_groups.length
    command = stop_groups.last.fetch('hooks').first.fetch('command')
    first_stop = hook_response(command, false)
    assert_includes first_stop.fetch('reason'), 'Session ID: fixture-session. Turn ID: fixture-turn.'
    assert_equal 'block', first_stop.fetch('decision')
    assert_equal({}, hook_response(command, true))
    assert_includes first_stop.fetch('reason'), 'under framework.path'
    refute_includes command, 'apps/leprechaun/src'

    before = snapshot
    run_cli('install', '--agent', 'codex')
    run_cli('update')
    assert_equal before, snapshot
  end

  def test_codex_install_migrates_the_existing_pilotfish_stop_hook
    run_cli('install')
    FileUtils.mkdir(target('.codex'))
    previous = { 'type' => 'command', 'statusMessage' => 'Checking for execution experience to record',
                 'command' => "jq -c 'apps/leprechaun/src/skills/capture-execution/SKILL.md'" }
    write('.codex/hooks.json', JSON.generate({ 'hooks' => { 'Stop' => [{ 'hooks' => [previous] }] } }))
    original_manifest = read('leprechaun.yaml')

    run_cli('install', '--agent', 'codex')

    stops = JSON.parse(read('.codex/hooks.json')).fetch('hooks').fetch('Stop')
    assert_equal 1, stops.length
    assert_equal 1, stops.first.fetch('hooks').length
    refute_includes stops.first.fetch('hooks').first.fetch('command'), 'apps/leprechaun/src'
    assert_equal original_manifest, read('leprechaun.yaml')
  end

  def test_codex_install_fails_before_writing_when_hooks_json_is_invalid
    FileUtils.mkdir(target('.codex'))
    write('.codex/hooks.json', 'malformed JSON')
    before = snapshot

    assert_includes run_cli('install', '--agent', 'codex', success: false), 'Invalid .codex/hooks.json'
    assert_equal before, snapshot
  end

  private

  def hook_response(command, active)
    event = JSON.generate({ stop_hook_active: active, session_id: 'fixture-session', turn_id: 'fixture-turn' })
    output, error, status = Open3.capture3(command, stdin_data: event)
    assert status.success?, error
    JSON.parse(output)
  end

  def run_cli(*args, success: true)
    output, error, status = Open3.capture3(RbConfig.ruby, File.join(APP, 'leprechaun.rb'),
                                           '--target', @target, '--source', @source, *args)
    assert_equal success, status.success?, output + error
    error
  end

  def manifest
    YAML.safe_load(read('leprechaun.yaml'))
  end

  def target(relative)
    File.join(@target, relative)
  end

  def read(relative)
    File.binread(target(relative))
  end

  def write(relative, contents)
    File.binwrite(target(relative), contents)
  end

  def snapshot
    Dir.glob(target('**/*'), File::FNM_DOTMATCH).select { |file| File.file?(file) }
       .to_h { |file| [file, File.binread(file)] }
  end
end
