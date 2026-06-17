# ADR 0001 — Fork LibreChat with a thin-hook-point override layer

- Status: accepted
- Date: 2026-06-17
- Base: LibreChat v0.8.6

## Context

We are building a product (asap-ai-agent) on top of LibreChat. We need deep customization (UI and backend behavior beyond what config exposes), a simple deployment runtime, and the ability to keep absorbing upstream updates without our changes silently breaking.

## Options considered

1. **Config / docker-override only** — `librechat.yaml`, `.env`, custom endpoints, MCP, `docker-compose.override.yml`. Zero drift cost, but cannot reach areas LibreChat doesn't expose (deep UI/backend changes). Insufficient on its own.
2. **Override scripts / patch-at-build** — keep upstream pristine, transform it at build time. Rejected: scripts accumulate, the apply step adds deployment-runtime complexity, and — critically — when upstream refactors a targeted file, scripts fail **silently** (worse than a loud merge conflict). It does not actually escape upstream drift.
3. **Fork + track upstream** — chosen.

## Decision

Fork LibreChat at a pinned release tag and maintain our changes as a clean, **rebasable commit series** on `custom/main`. Discipline:

- **Config-first:** use sanctioned extension points whenever they cover the need (option 1) — zero rebase cost.
- **Thin hook-points:** real logic lives in `custom/`; upstream files get the minimal wiring (ideally one import + one call), each marked `CUSTOM:`.
- **Never reformat upstream files** (keeps conflicts line-local).
- **Inventory** every touched upstream file in `OVERRIDES.md` (automated by a hook) — that is exactly the rebase conflict set.
- **Rebase-forward** onto new tags with `git rebase --onto`; lint + tests gate the result.

## Consequences

- (+) Upgrades use git's mature 3-way merge; conflicts are loud and line-local, not silent.
- (+) Deployment is a normal build — no custom apply-runtime.
- (+) `custom/` logic is conflict-free no matter how much upstream moves.
- (−) Some upstream files are modified directly; discipline (markers, inventory, thin hooks) is required to keep the merge surface small.
- (−) Rebasing a long-lived series across a big upstream jump still needs care; do it tag-by-tag.
