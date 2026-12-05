---
name: compose-response
description: Compose or review evidence-grounded responses to tickets, issue reports, support requests, review comments, and stakeholder questions. Use when drafting an initial reply, clarification request, investigation update, explanation, defect confirmation, or resolution response.
---

# Compose Response

Compose a response that addresses the recipient's actual questions and accurately reflects what is known, what is uncertain, and what should happen next.

## Scope

Use the original request, conversation context, available findings, evidence, and any authorized decisions or commitments. Use the requested language, audience, tone, and channel when provided; otherwise infer reasonable defaults from context.

This skill does not require an investigation, perform a fix, or authorize external communication. If evidence is missing, identify the gap and compose an appropriately limited response, or return the missing evidence needed to the calling agent.

## Procedure

### 1. Understand the request

- Identify the recipient, their goal, and every explicit or implied question that materially affects that goal.
- Distinguish what they reported from what has been independently established.
- Identify any decision they need to make, operational impact, or immediate concern.

### 2. Establish the evidence boundary

For each material question, determine whether the available information is:

- **Confirmed:** supported by relevant evidence, within its actual scope.
- **Inferred:** a plausible interpretation or hypothesis, not yet verified.
- **Unknown:** missing, inaccessible, conflicting, or insufficient to support a conclusion.

Keep reported observations, observed system behavior, intended behavior, root cause, and verified resolution distinct. Evidence of current implementation alone does not establish business correctness or prove what occurred in a particular execution.

Do not invent findings, citations, investigation activities, approvals, or commitments. If evidence conflicts, acknowledge the conflict rather than arbitrarily selecting a conclusion.

### 3. Choose the response intent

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

### 4. Compose the response

- Lead with the answer, relevant finding, or current limitation. Address each material question separately when useful.
- Explain why only to the extent supported by evidence. Make consequential uncertainty explicit; omit speculative causes unless they help the recipient take an appropriate next step.
- Use the recipient's terminology and appropriate technical depth. Prefer concise, natural language over generic acknowledgements, boilerplate, or unnecessary internal details.
- Include relevant impact, next steps, or safe interim guidance when needed and supported. Do not present unauthorized operational guidance as policy.
- Ask only for information that materially enables progress and cannot reasonably be obtained from existing sources. Explain why it is needed when useful. Avoid unnecessary sensitive information.
- Include references or supporting evidence when useful and appropriate for the audience. Do not expose internal logs, credentials, personal data, or other restricted information.
- Do not promise ownership, follow-up, timelines, fixes, or outcomes unless supported by an authorized commitment. Do not imply that work is underway when it is not established.

Use a structure appropriate to the request rather than imposing a fixed template. A concise answer may be sufficient.

### 5. Review before delivery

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
