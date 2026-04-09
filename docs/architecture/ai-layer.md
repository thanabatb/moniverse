# AI Layer

## Purpose

The AI layer is optional and should sit on top of the core finance logic.

## Candidate Use Cases

- Category suggestion
- Insight explanation
- Plain-language summaries of spending patterns

## Example Prompt

Analyze expenses and suggest optimizations.

## Example Output

- Subscription cost per year
- Potential savings
- Unnecessary expenses

## Implementation Guidance

- Do not block core features on AI.
- Keep AI outputs advisory, not authoritative.
- Store generated explanations separately from core transaction data.
