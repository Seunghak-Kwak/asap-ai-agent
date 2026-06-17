---
description: Add a customization to the LibreChat fork the structured way (spec -> thin hook-point -> verify)
---

You are adding a customization to a **LibreChat fork**. Follow the override discipline in CLAUDE.md. The user's request: $ARGUMENTS

Do this in order, and **stop for confirmation after step 2 (plan)** before editing any upstream file:

1. **Spec check** — Is there a spec in `specs/` for this? If not and the change is non-trivial, draft one from `specs/TEMPLATE.md`. State the outcome and verification criteria explicitly.
2. **Plan & locate** — Find the exact upstream hook-point(s). Decide what goes in `custom/` vs the one-line wiring in upstream. First confirm whether config (`librechat.yaml` / `.env` / MCP / custom endpoint / compose override) could do it instead — prefer that. Present the plan and wait.
3. **Implement** — Real logic in `custom/`. In upstream files, add only the minimal wiring and mark it `// CUSTOM: <why>` (or the language's comment form). Never reformat the upstream file.
4. **Verify** — Run `npm run lint` and the relevant `npm run test:*`. Report results honestly; don't claim done until they pass.
5. **Confirm inventory** — Ensure each touched upstream file is in `OVERRIDES.md` (the hook adds it automatically) and each carries its `CUSTOM:` marker.
