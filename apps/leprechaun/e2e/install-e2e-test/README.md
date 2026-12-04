# Leprechaun Install E2E

From the Pilotfish root, run `ruby apps/leprechaun/e2e/install-e2e-test/run.rb`. This requires Git, Ruby 2.7 or newer, and an authenticated Codex CLI with access to its model. The fixture itself needs only local file reads.

The runner stages the current Leprechaun source and overlays a test-only pack and skill in a temporary directory. It asks a workspace-write Codex session in a separate fixture repository to install Leprechaun for an architecture task. It checks that the agent selects Architecture Discussion in the manifest, preserves the repository instructions, and asks about the `order-intake` pack and its required skill before copying either resource.

The runner supplies explicit approval in a new workspace-write session and checks that the pack and skill are installed and the pack is enabled. It then gives a fresh read-only Codex session only an architecture question. It checks the tool output for the workflow, pack, and skill, and checks the answer for the event flow and implementation references. A before-and-after comparison checks for changes to the fixture files.

The command exits nonzero on failure and prints the temporary directory containing session logs, final answers, and repository copies. The runner uses the CLI's default model configuration with user configuration disabled.
