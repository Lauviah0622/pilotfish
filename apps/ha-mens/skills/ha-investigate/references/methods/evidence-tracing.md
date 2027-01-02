# Evidence tracing and domain research

Use for how/why questions, unfamiliar domains, and checking actual behavior against architecture. Inputs: clear question, readable sources, time boundary. Read-only by default.

1. Define the claim to answer and unknowns that would change decisions. Start with the project README, entry points, types, tests, relevant designs, or reliable domain documents.
2. Trace representative input to observable output: entry → calls/data dependencies → state owner → side effects → consumers. Name actual files/symbols and important branches; do not infer boundaries from directory names.
3. For why questions, inspect ADRs, commits, issues, or documents. Separate current behavior, confirmed historical rationale, and inferred rationale. State missing history. Prefer primary sources and official specifications for external research; record versions, applicability, and contradictory evidence.
4. Cross-check material claims against actual execution, a minimal sample, or independent sources. Stated design is not runtime evidence. If tools are unavailable, distinguish verified and unverified items.
5. Stop when the answer supports the current decision. Deliver overview, concrete flow/model diagram, source locations, caveats, confidence, and next steps. Do not fix things incidentally.

Example: trace log stream ordering from event ID generation through stream consumption, deduplication, cache merge, and UI render. Use commit evidence for historical motivations; never invent them.

Sources: pstack Investigation; interview Q5 and Q9. Applies to accessible repo/domain material; do not cross privacy or authorization boundaries.
