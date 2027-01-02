# Prototype — answer a design question with minimal implementation

Trigger: unclear interface differences or uncertain behavioral/technical feasibility. Inputs: decision question, acceptable cost, observable success/failure, scratch permissions.

1. Use [experiment](../methods/experiment.md) to frame the decision. If the direction is already set and only delivery remains, route to Feature. Without permission, propose the experiment or actionable steps only.
2. For open directions, gather references or short sketches first. Compare layouts/flows with identical data and clear labels. Choose the lightest interactive medium; isolate production and avoid building formal architecture or test infrastructure.
3. Run a minimal prototype and observe the actual decision surface: real screens/interactions for visual choices, observable input/output for behavior, comparable baseline for performance. If tools are missing, provide steps and mark not run.
4. Report variants, observations, recommendation, and limitations. If indistinguishable, improve the experiment once or return the decision; do not polish indefinitely.
5. Retain scratch location and decision, and mark the prototype as not production-ready. Route production work to `ha-deliver`; do not silently move scratch code into production source.

Done: evidence sufficient for the next decision or explicit inconclusive result. Source: pstack Prototype, adapted for authorized experiments and medium selection.
