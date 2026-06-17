# Upstream override inventory

Every upstream (LibreChat) file we modify is listed below. The list is maintained **automatically** by `.claude/hooks/track-and-format.mjs` on each edit — don't hand-curate it, but do review it before a rebase onto a new upstream tag.

**Why this exists:** at rebase time, this is the exact set of files where conflicts can occur. Keep it as short as possible — prefer `custom/` modules and config over editing upstream (see [CLAUDE.md](./CLAUDE.md)).

Each listed change is also marked in the source with a `CUSTOM:` comment, so `git grep -n "CUSTOM:"` finds the actual edits.

<!-- BEGIN AUTO-INVENTORY -->
- `CLAUDE.md` — prepended a marked fork banner at the very top; upstream content unchanged below it
<!-- END AUTO-INVENTORY -->
