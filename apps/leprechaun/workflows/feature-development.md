# Feature Development

Start with a requirements note in the product repository and its list of selected packs, if it has one. If the requirements are already agreed, start by choosing the packs for the task.

1. **Confirm the specification.** Agree on the user scenario, expected behavior, and acceptance criteria with the person requesting the feature. Record important constraints and open questions, and give each criterion a stable ID such as `AC-01`. Let the requester decide product questions that affect implementation.
2. **Choose packs for the task.** Use the agreed scope and acceptance criteria to select relevant packs from the repository's list or those named in the task. Read those packs and look up the relevant registry entries and skills by ID. Check which tools support the current agent and are available in its environment. If the task needs no pack, continue with the repository's existing tools and instructions. [Pack format](../packs/README.md)
3. **Implement.** Read the relevant code and development instructions in the product repository. Use the selected packs where they help implement the agreed behavior, run checks, and fix issues within scope. If requirements conflict, return to the specification discussion with a concrete example.
4. **Verify.** Use the relevant tools and skills from the selected packs to check each acceptance criterion. Fix failures within scope and rerun the affected checks. Record evidence and any pending checks in `acceptance.md` alongside the specification. [Verify Acceptance](../skills/verify-acceptance/SKILL.md)
5. **Hand off.** Give the requester a summary of the changes and `acceptance.md` for review. Call out any failed criteria or criteria still pending verification.

## Minimal Specification Example

- **Goal** · Let users quickly return to the full set of search results.
- **AC-01** · When the search field contains text, clicking **Clear** empties the field and restores the full results list.
- **Verification** · Enter a search term in the browser and confirm that the results narrow. Then click **Clear** and check the field and results list.



## Implementation Readiness

Before implementation:

- Identify affected components and system boundaries.
- Confirm externally observable behavior.
- Confirm contracts shared by affected components.
- Resolve ambiguities that affect acceptance criteria.
- Distinguish implementation decisions from
  product decisions.

Do not silently change approved requirements,
contracts, or acceptance criteria.

If an unresolved decision changes user-visible
behavior or an existing public contract,
request clarification before proceeding.