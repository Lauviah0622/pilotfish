# Architecture — realize domain concepts as engineering boundaries

Trigger: cross-module work, data/state boundaries, consequential interfaces, new system shape. Inputs: objective and core semantics, current system, quality and cost constraints.

1. Trace current code paths, state ownership, dependencies, and consumers (use `ha-investigate` if needed). Identify likely design risks. Do not infer responsibilities from a file tree alone.
2. If domain semantics remain unclear, use [conceptual-design](conceptual-design.md). Otherwise propose a minimal target shape: module responsibilities, state ownership, types/interfaces, main data/control flows, and invariants. Use representative calls to show what callers need to know.
3. Use [comparison](../methods/comparison.md) for high-risk or genuinely different shapes. Assess duplicated state, invalid states, dependency direction, readability, migration and verification cost. Use [prototype](prototype.md) when needed; layer count is not quality.
4. Apply [scope-distillation](../methods/scope-distillation.md) to remove speculative abstractions. Identify obsolete paths, compatibility needs, and rollback; require only changes the current scope can support.
5. Confirm important semantics and choices with the human. Retain rationale, invariants, current shape, and delegated adjustments. If asked only for design, stop here; route implementation to `ha-deliver`.

Done: representative cases trace to implementation responsibilities, major risks have verification paths, and consequential design can be reviewed/evolved. Deliver boundary diagram, types/signatures or flow, trade-offs, and open risks. Sources: pstack Architect; Fairbanks's risk-driven architecture; interview Q7–10.
