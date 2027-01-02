# Compare and synthesize alternatives

Use when materially different options exist and a wrong choice has cost. A single comparison suffices for small tasks; do not spawn agents for appearances. Inputs: decision question, common requirements, constraints, costs.

1. Define a common task and 3–5 discriminating criteria (e.g. intent fit, feasibility, change cost, verifiability), plus non-negotiables. Avoid arbitrary weights and false precision.
2. If one agent suffices, generate genuinely different options with assumptions and counterexamples. If independent workers are available and their value outweighs cost/latency, give candidates the same grounding and task, isolated workspaces, and no visibility into each other's outputs. Otherwise label it a single-context comparison, not independent generation.
3. Compare the same cases and evidence. For high-risk subjective decisions, consider a separate judge and anonymous labels; different models are optional. Disclose missing candidates or judges; never fabricate them. On disagreement, inspect criteria and evidence.
4. Choose a base that maintains a coherent mental model. Incorporate only materially helpful elements that preserve the core; do not average or mechanically splice. If divergence stems from an unclear question, reframe and compare again or ask the human to decide.
5. Re-verify the synthesis on original cases; retain rejection rationale, unknowns, and recommendation. If differences are immaterial, choose a simpler reversible option or keep the current design.

Done: an explainable recommendation or necessary human choice, traceable criteria and evidence, no false claims of independence or verification. Sources: pstack Arena (independent generation, judgment, synthesis); Anthropic workflow patterns. Risk-proportionate, not tied to models or tools.
