# Architecture Discussion

Start with a question about how a repository is organized, where a behavior lives, or how the design could evolve. Keep the session read-only and discuss the findings with the requester in the conversation.

1. **Frame the question.** Read the relevant repository instructions and establish which behavior, component, or design decision the requester wants to understand. For a general overview, identify the repository's purpose and main components, then pick one representative flow to anchor the discussion.
2. **Trace the current design.** Use local file reads and searches to follow the flow from an entry point to the code that handles it. Identify the responsibilities of the components involved and what crosses their boundaries. Check tests or configuration where they clarify the behavior, and consult Git history when past decisions matter. Read any relevant packs declared by the repository when they provide methods or context for the investigation. [Pack format](../packs/README.md)
3. **Discuss the findings.** Explain the current design with file and line references. Flag any conclusions that still need confirmation. If the requester is considering a change, compare the viable options, which components each would affect, and the trade-offs that matter for the decision. Close with any questions that still need the requester's input.
