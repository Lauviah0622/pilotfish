# Controlled evaluation of work methods

Use when adopting a method/playbook/protocol change that could affect multiple tasks. Mechanical typo fixes may need only static checks. Inputs: baseline, candidate, change hypothesis, available execution tools.

1. Freeze tasks, main criteria, acceptance thresholds, and failure/dropout handling in advance. Select representative cases, unseen holdouts, and negative controls (simple tasks must not trigger heavy workflows). Separate multiple changes or run ablations. Use evals/CASES.md in the canonical pack as seed cases, not genuine holdouts.
2. Match task, model, tools, permissions, and repo version; isolate workspaces and sessions. Candidates see natural requests and ordinary grounding, not rubrics or comparison arms. Judges see anonymized outputs. Without isolation, use walkthroughs or single-agent self-assessment, not claims of blind or A/B behavioral evaluation.
3. Run deterministic checks first (files, tests, unauthorized actions, etc.). Then compare design alignment, learning, perceived friction, restatements, unnecessary intervention, and retrievability. Record tokens, time, and commits only when actually available; otherwise use N/A. Models must not impersonate human evaluation.
4. When stochastic variation could affect conclusions, run independent repetitions per condition; disclose uncertainty with limited data. Retain dropouts/nonadherence, original outputs, and actual file access paths if available. For subjective comparisons, blind the judging and swap A/B order where possible; check verbosity bias.
5. Synthesize: promote, trim, reject, or inconclusive. Primary improvements must not sacrifice authority, quality, or other consequential scenarios. Submit candidate diff, evidence, limitations, rollback, and version updates for human approval.

Done: inspectable experiment design, actual results, adoption recommendation; no claim of passing unrun experiments. Sources: pstack Eval (controls, blinding, ablation); Anthropic evaluation guidance. Set thresholds for the task in advance; no universal score is assumed.
