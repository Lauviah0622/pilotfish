---
name: compose-response
description: Compose or review evidence-grounded responses to tickets, issue reports, support requests, review comments, and stakeholder questions. Use when drafting an initial reply, clarification request, investigation update, explanation, defect confirmation, or resolution response.
---

# Compose Response

Compose a response that addresses the recipient's actual questions and accurately reflects what is known, what is uncertain, and what should happen next.

## Scope

Use the requested language, audience, tone, and channel when provided. Otherwise infer reasonable defaults from context.

Look up existing evidence before drafting substantive answers. A new investigation, a fix, and external communication each require their own task scope.

## Procedure

### 1. Understand the request

- Identify the recipient and the decision or outcome they need. List each explicit question and any implied question that materially affects that outcome.
- Distinguish what they reported from what has been independently established.
- Identify any decision they need to make, operational impact, or immediate concern.

### 2. Find evidence for each question

Start with the original request and current conversation, including attachments, prior tool results, and decisions already made. Use issue IDs, names, exact error text, or other identifiers to find relevant sources and follow links to supporting records. Search the sources available in the environment that can answer the question.

| Where to look | What it can establish |
| --- | --- |
| Conversation, task tracker, linked issues, and discussion threads | What was reported, decisions recorded there, current status, and links to supporting evidence |
| Project documents, product specs, and decision records | Intended behavior, approved rules, acceptance criteria, and the scope of a decision |
| Repository investigation notes, source code, tests, Git history, and pull requests | Reproduced causes, behavior in a specific revision, what changed, and open work |
| Reproduction and acceptance records, test output, logs, traces, screenshots, exports, and release or deployment records | What was observed, for which input, version, and environment, and whether a fix reached the relevant environment |

Treat an existing reply as a draft to check against its sources. Prefer direct records for material claims. Match the record to the subject, version, environment, and output in the question. A requirement supports expected behavior, a code change supports implementation, and an observed result supports only the scope that was verified.

Stop when the relevant questions are supported or the remaining material gaps are clear. If accessible sources leave a gap, answer what you can and ask a focused question only when the requester can supply the missing information or decision.

### 3. Establish the evidence boundary

For each material question, determine whether the available information is:

- **Confirmed:** supported by relevant evidence, within its actual scope.
- **Inferred:** a plausible interpretation or hypothesis, not yet verified.
- **Unknown:** missing, inaccessible, conflicting, or insufficient to support a conclusion.

Keep reported observations, observed system behavior, intended behavior, root cause, and verified resolution distinct. Evidence of current implementation alone does not establish business correctness or prove what occurred in a particular execution.

Do not invent findings, citations, investigation activities, approvals, or commitments. If evidence conflicts, acknowledge the conflict rather than arbitrarily selecting a conclusion.

### 4. Choose the response intent

Choose one or more intents as appropriate. Different questions in the same request may require different intents.

| Intent | When to use |
| --- | --- |
| Initial response | The concern is understood, but no supported conclusion is available. |
| Clarification request | A specific missing detail is necessary to proceed and cannot reasonably be obtained from existing context or available sources. |
| Investigation update | Partial findings are available, with material questions still unresolved. |
| Explanation | Evidence supports an answer about the relevant behavior or cause. |
| Defect confirmation | Evidence establishes a discrepancy between actual and expected behavior. |
| Resolution response | The corrective action and relevant verification are established. |

Do not announce a defect, fix, or closure merely because it is suspected, planned, or implemented but unverified.

### 5. Compose the response

- Answer each material question in the order the recipient raised it, unless their immediate decision calls for a different order. Lead each answer with the conclusion or current limitation, then give the evidence or next step that matters to the recipient. Use separate paragraphs or a short list for multiple questions.
- Explain why only to the extent supported by evidence. Make consequential uncertainty explicit; omit speculative causes unless they help the recipient take an appropriate next step.
- Use the recipient's terminology and appropriate technical depth. Prefer concise, natural language over generic acknowledgements, boilerplate, or unnecessary internal details.
- Include relevant impact, next steps, or safe interim guidance when needed and supported. Do not present unauthorized operational guidance as policy.
- Include related findings when they explain an answer, change the recipient's decision, or respond to a request about broader impact.
- Include references or supporting evidence when useful and appropriate for the audience. Do not expose internal logs, credentials, personal data, or other restricted information.
- Do not promise ownership, follow-up, timelines, fixes, or outcomes unless supported by an authorized commitment. Do not imply that work is underway when it is not established.

Use a structure appropriate to the request rather than imposing a fixed template. A concise answer may be sufficient.

### 6. Review before delivery

Check that:

- Every material question is answered or explicitly identified as unresolved.
- Each factual claim is supported, and its wording does not exceed the evidence.
- The response distinguishes actual behavior from intended behavior and a proposed fix from a verified resolution where relevant.
- The recipient can understand any necessary next step without misleading assumptions.
- The language, tone, detail, and disclosures fit the audience and channel.
- No unsupported commitments, unnecessary questions, or sensitive internal details remain.

Revise the draft if any check fails.

## Output

Return a ready-to-use response draft in the requested format and language. Do not include internal reasoning, evidence classifications, or review checklists in the recipient-facing response unless requested and appropriate.

If material evidence gaps or decisions require the calling agent's attention, provide a separate internal note containing only those actionable gaps or decisions. Omit the note when unnecessary or when the user requests only the response text.

Draft by default. Publish, send, or change external ticket state only when explicitly authorized and supported by the calling environment.
