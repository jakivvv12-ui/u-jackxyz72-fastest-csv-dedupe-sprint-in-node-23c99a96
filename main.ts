import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = [
  "// main.mjs: CSV dedupe — header once, exact duplicate data rows dropped, first wins.",
  "import { readFileSync, writeFileSync, readdirSync, mkdirSync } from 'node:fs';",
  "const id = process.argv[2] ?? readdirSync('/input').find(n => n.endsWith('.in'))?.slice(0, -3);",
  "if (id) {",
  "  const text = readFileSync(`/input/${id}.in`, 'utf8');",
  "  const lines = text ? text.split('\\n') : [];",
  "  if (lines.at(-1) === '') lines.pop(); // ignore one trailing empty line",
  "  const seen = new Set();",
  "  const out = lines.length ? [lines[0]] : [];",
  "  for (let i = 1; i < lines.length; i++) {",
  "    const row = lines[i];",
  "    if (!seen.has(row)) { seen.add(row); out.push(row); }",
  "  }",
  "  mkdirSync('/output', { recursive: true });",
  "  writeFileSync(`/output/${id}.out`, out.length ? out.join('\\n') + '\\n' : '');",
  "}",
].join('\n') + '\n';

const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
