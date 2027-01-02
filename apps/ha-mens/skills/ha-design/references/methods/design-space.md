# Design space exploration

Use when there is only one candidate, domain cases may be missing, or common patterns need to be exceeded. Not needed for a known local fix without consequential unknowns. Inputs: objective, constraints, current proposal, real examples.

1. Derive 3–7 meaningful dimensions from domain behavior rather than technical labels: subject, time, quantity, state, composition, order, ownership, failure/cancellation, etc. Select by domain; do not impose a fixed taxonomy.
2. List real values, plausible boundaries, and unknowns for each dimension; mark current requirement, plausible hypothetical, or not applicable. Identify dependencies; impossible combinations are not features.
3. Avoid brute-force Cartesian enumeration. Cover normal cases, each axis's boundaries, and high-risk interactions first; select a few combinations that could change the model. Use pairwise testing when useful, without claiming exhaustive coverage.
4. Generate alternatives by changing fundamental relationships, allocation of responsibilities, or interaction—not merely names or frameworks. Seek cross-domain analogies and prior art, explaining where the analogy breaks. In open exploration, show possibilities before defect assessment.
5. Use [comparison](comparison.md) or a lightweight contrast to choose ways to test key hypotheses. Mark new needs as discoveries/proposals, not automatic scope additions.

Example: permanent/time-limited promotions crossed with exclusive/stackable rules raise validity and ordering questions during recalculation. Test cases that distinguish models; do not immediately build scheduling or a promotion registry.

Done: explicit dimensions, representative cases, consequential unknowns, and next steps. Stop or let the user choose direction when further exploration adds no material insight. Sources: Design Council's divergence/convergence; interview Q3–6 on enumeration, composition, and cross-domain inspiration.
