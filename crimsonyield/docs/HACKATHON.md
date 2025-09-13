# HACKATHON NOTES

Crimsonyield is built as a hackathon starter:
- Focus: Stacks + sBTC integration and AI-driven strategy recommendations.
- Deliverables:
  - Demo-ready UI
  - Mock AI endpoint at /api/ai/optimize
  - Mock Stacks wallet generation in /src/lib/stacks.ts
  - Clarity contract stubs in /contracts

## How to extend
- Replace mock AI with real LLM calls (OpenAI, Anthropic, etc.)
- Integrate @stacks/connect flows for real wallet auth and transactions.
- Implement server-side encryption and secure key management.