# Leprechaun Install E2E

From the Pilotfish root, run `ruby apps/leprechaun/e2e/install-e2e-test/run.rb`. This requires Git, Ruby 2.7 or newer, and an authenticated Codex CLI with access to its model. The fixture itself needs only local file reads.

The runner stages the current Leprechaun source and overlays a test-only pack and skill in a temporary directory. It opens a new workspace-write Codex session in a separate fixture repository and asks it to install Leprechaun with Architecture Discussion and the `order-intake` pack. It checks the copied framework, manifest, and preserved repository instructions on disk.

The runner opens a second Codex session in read-only mode and gives it only an architecture question. It checks the tool output for the workflow, pack, and skill, and checks the answer for the event flow and implementation references. A before-and-after comparison checks for changes to the fixture files.

The command exits nonzero on failure and prints the temporary directory containing both session logs, final answers, and repository copies. The runner uses the CLI's default model configuration with user configuration disabled.
