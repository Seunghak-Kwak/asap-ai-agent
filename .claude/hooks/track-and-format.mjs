#!/usr/bin/env node
// PostToolUse hook (Edit|Write|MultiEdit) for the LibreChat fork.
//
// It classifies the edited file as OURS vs UPSTREAM and acts accordingly:
//   - OURS     -> auto-format with the repo's prettier (readability). Never touches upstream.
//   - UPSTREAM -> record the path in OVERRIDES.md so every fork modification is
//                 inventoried for clean rebases onto future LibreChat tags.
//
// Fail-safe by design: any error exits 0 so editing is never blocked.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { relative, resolve, isAbsolute, extname } from 'node:path';

const ROOT = process.env.CLAUDE_PROJECT_DIR || process.cwd();

// Paths that belong to *us* (the override layer), not to upstream LibreChat.
// Note: root CLAUDE.md is upstream-origin (we only prepend a marked banner), so it is
// intentionally NOT listed here — edits to it get inventoried like any upstream file.
const OURS_PREFIXES = ['custom/', 'specs/', 'docs/', '.claude/'];
const OURS_FILES = new Set(['OVERRIDES.md']);

const FORMATTABLE = new Set([
  '.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs', '.json', '.md', '.css', '.yml', '.yaml',
]);

const INV_BEGIN = '<!-- BEGIN AUTO-INVENTORY -->';
const INV_END = '<!-- END AUTO-INVENTORY -->';

function readInput() {
  try {
    return JSON.parse(readFileSync(0, 'utf8'));
  } catch {
    return null;
  }
}

function relPath(p) {
  if (!p) return null;
  const abs = isAbsolute(p) ? p : resolve(ROOT, p);
  return relative(ROOT, abs).split('\\').join('/');
}

function isOurs(rel) {
  if (OURS_FILES.has(rel)) return true;
  return OURS_PREFIXES.some((pre) => rel.startsWith(pre));
}

// Format our own files only, using the repo's local prettier. Skips silently if
// deps aren't installed yet or the extension isn't formattable.
function formatOurs(rel) {
  const bin = resolve(ROOT, 'node_modules/.bin/prettier');
  if (!existsSync(bin)) return;
  if (!FORMATTABLE.has(extname(rel))) return;
  try {
    spawnSync(bin, ['--write', '--log-level', 'silent', rel], { cwd: ROOT, stdio: 'ignore' });
  } catch {
    /* never block editing */
  }
}

// Append an upstream file to the OVERRIDES.md inventory (deduplicated).
function recordUpstream(rel) {
  const file = resolve(ROOT, 'OVERRIDES.md');
  let text = existsSync(file) ? readFileSync(file, 'utf8') : '';
  if (!text.includes(INV_BEGIN)) {
    text += `\n${INV_BEGIN}\n${INV_END}\n`;
  }
  const line = `- \`${rel}\``;
  if (!text.includes(line)) {
    text = text.replace(INV_END, `${line}\n${INV_END}`);
    writeFileSync(file, text);
  }
  process.stderr.write(
    `[override] upstream file modified: ${rel}\n` +
      `           -> keep it a thin hook-point, mark the change with a CUSTOM comment,\n` +
      `              and move real logic into custom/. (logged to OVERRIDES.md)\n`,
  );
}

function main() {
  const input = readInput();
  if (!input) return;
  const rel = relPath((input.tool_input || {}).file_path);
  if (!rel || rel.startsWith('..')) return; // missing path or outside the repo
  if (isOurs(rel)) formatOurs(rel);
  else recordUpstream(rel);
}

try {
  main();
} catch {
  /* never block editing */
}
process.exit(0);
