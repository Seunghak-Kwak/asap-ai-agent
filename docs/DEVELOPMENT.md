# Development

Fork of LibreChat pinned at **v0.8.6**. Monorepo workspaces: `api`, `client`, `packages/*`. Node v20.19.0+ / ^22.12.0 / >=23 (this machine: 22), npm 11 (bun optionally supported via the `b:*` scripts).

> The **authoritative** command + testing reference is upstream's own guidance in [`CLAUDE.md`](../CLAUDE.md) (the *Development Commands* and *Testing* sections). This file only adds the fork-specific setup and upgrade flow.

## First-time setup

```bash
npm run smart-reinstall                     # install (if lockfile changed) + build via Turborepo
cp .env.example .env                        # then fill in secrets
cp librechat.example.yaml librechat.yaml    # runtime config (endpoints, MCP, UI)
```

LibreChat needs **MongoDB** and **Meilisearch** — easiest via Docker (below).

## Run — local dev

```bash
npm run backend:dev      # Express API with nodemon
npm run frontend:dev     # Vite dev server (client/)
```

## Run — full stack (Docker)

```bash
docker compose up -d
```

Customize the container setup via `docker-compose.override.yml` (copy LibreChat's `docker-compose.override.yml.example`) — this keeps the upstream `docker-compose.yml` pristine.

## Build

```bash
npm run build            # all compiled code via Turborepo (parallel, cached) — preferred
# npm run frontend       # legacy sequential fallback, if Turborepo misbehaves
```

## Quality gates

```bash
npm run lint             # eslint
npm run lint:fix
npm run format           # prettier across the repo — avoid on upstream files;
                         # our hook formats only OUR files, per-file, on save
npm run test:api
npm run test:client
npm run e2e
```

## Updating to a newer upstream tag (rebase-forward)

Our changes are a commit series on top of the pinned tag. To move from `v0.8.6` to `vX.Y.Z`:

```bash
git fetch upstream --tags
git checkout custom/main
git rebase --onto vX.Y.Z v0.8.6 custom/main
# resolve conflicts — they can only occur in files listed in OVERRIDES.md
npm ci && npm run lint && npm run test:api && npm run test:client
# then bump the pinned-base references in CLAUDE.md and this file to vX.Y.Z
```

Because real logic lives in `custom/`, conflicts are limited to the thin hook-points in upstream files.
