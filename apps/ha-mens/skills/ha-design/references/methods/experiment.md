# Decision-driven experiment / prototype

Use when text cannot settle interaction, implementation cost is hard to predict, or performance/behavior is uncertain. Inputs: decision-changing question, safe feasible experiment environment, cost boundary.

1. State the hypothesis, alternatives, observable results that support/refute it, and what the experiment cannot answer. No decision question means no prototype.
2. Choose the cheapest discriminating medium: editable wireframe, interactive HTML, data-model script, walking skeleton, benchmark. Compare options using the same representative data and scenarios. For layout alone, avoid production APIs, databases, or abstractions.
3. Isolate scratch work/branch and mark it disposable. Writing and execution still require authorization; avoid real sensitive data and external writes. If execution is unavailable, provide actionable steps and mark not run.
4. Observe the target behavior directly (screenshots, interaction, inputs/outputs, measurements); record environment and limitations. For performance, use a baseline and repeat under identical conditions; avoid conclusions from one noisy run. Compilation is not experience evidence.
5. Compare observations and recommend a direction. If indistinguishable, narrow the uncertainty or mark inconclusive. Do not promote scratch code automatically; use Feature for production. Reuse requires explicit adoption and quality verification.

Done: observations supporting a decision, or clear limitations and next steps. Deliver scratch path, observations, decision/unknowns. Sources: pstack Prototype; Design Council small experiments; Fairbanks's risk-driven model. Retains collaboration and authorization boundaries.
