---
name: ha-investigate
description: "Research a domain, trace how or why a system works, investigate causes and suspected defects using evidence. Read-only investigation by default; find counterexamples."
---

# Investigate

Default to read-only work, evidence gathering, and safe experiments within authorization; do not fix things incidentally. Ground findings in actual code, domain sources, and runtime evidence. Distinguish facts, historical rationale, inference, and unproven defects. State missing tools or evidence. Read only needed methods; answer simple questions directly. An explicit fix request routes to the bug-fix playbook in `ha-deliver`; investigation intent does not authorize implementation.

## Select a playbook by intent

- [investigation](references/playbooks/investigation.md): how/why, research, read-only defect investigation

## Read a method for a single activity

- [evidence-tracing](references/methods/evidence-tracing.md): code paths, history, domain research
- [hypothesis-testing](references/methods/hypothesis-testing.md): reproduction, hypothesis elimination, defect confirmation
