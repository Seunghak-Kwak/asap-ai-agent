# <Title>

> Status: draft · Owner: <you> · Upstream base: v0.8.6

## 1. Outcome
What is true after this ships? One or two observable sentences.

## 2. Scope boundaries
- In scope:
- Out of scope (explicitly):

## 3. Constraints & prior decisions
- Constraints (perf, security, compatibility, must-stay-upstream-compatible, ...):
- Prior decisions this depends on (link ADRs / other specs):

## 4. Override plan (fork-specific)
- Config-first option considered? (librechat.yaml / .env / custom endpoint / MCP / compose override): <yes/no — why code is needed>
- New modules in `custom/`:
- Upstream hook-points to touch (file → the one-line wiring), each to be marked `CUSTOM:`:

## 5. Task breakdown
- [ ] ...
- [ ] ...

## 6. Verification criteria (the done-gate)
- [ ] `npm run lint` clean
- [ ] tests / eval: <which `npm run test:*`> pass
- [ ] manual check: <steps>
