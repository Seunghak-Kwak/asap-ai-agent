# specs/ — what we build, before we build it

We use **guided plan → implement → verify**. Before a non-trivial change, write a spec here. The spec is the source of truth; update it as decisions change (a living document).

- Copy `TEMPLATE.md` to `NNNN-short-name.md`.
- Be specific about inputs, outputs, and constraints — vagueness is where agents go wrong.
- The **Verification criteria** section is the gate: the change isn't done until those pass. For agent-app behavior, prefer concrete evals/tests over prose.

Run `/override` to start the workflow against a spec.
