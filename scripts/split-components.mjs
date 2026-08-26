/**
 * Extracts the React Bits components bundled in Components.txt into real source
 * files, byte-for-byte. Run once during setup:  node scripts/split-components.mjs
 *
 * Kept in the repo so the vendored components can be regenerated if Components.txt
 * is ever refreshed from reactbits.dev.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = join(root, 'src', 'components', 'reactbits');
const lines = readFileSync(join(root, 'Components.txt'), 'utf8').split(/\r?\n/);

/** Collect a fenced block that starts on the first ``` at or after `from`. */
function fence(from) {
  let i = from;
  while (i < lines.length && !lines[i].startsWith('```')) i++;
  if (i >= lines.length) return null;
  const lang = lines[i].slice(3).trim();
  const body = [];
  i++;
  while (i < lines.length && lines[i].trim() !== '```') body.push(lines[i++]);
  return { lang, body, end: i };
}

/** Index every `### <Heading>` so sections can be located by name. */
const headings = lines
  .map((l, n) => (l.startsWith('### ') ? { text: l.slice(4).trim(), n } : null))
  .filter(Boolean);

const starts = lines
  .map((l, n) => (/^## Integrate the <(\w+) \/>/.test(l) ? { name: RegExp.$1, n } : null))
  .filter(Boolean);

mkdirSync(OUT_DIR, { recursive: true });

const report = [];
for (const [idx, { name, n }] of starts.entries()) {
  const end = idx + 1 < starts.length ? starts[idx + 1].n : lines.length;
  const within = (label) =>
    headings.find((h) => h.n > n && h.n < end && h.text.startsWith(label));

  const src = within('Full Component Source');
  const css = within('Component CSS');
  const deps = within('Dependencies:');

  if (!src) throw new Error(`No component source found for ${name}`);

  const jsx = fence(src.n + 1);
  writeFileSync(join(OUT_DIR, `${name}.jsx`), jsx.body.join('\n').trimEnd() + '\n');

  let cssLines = 0;
  if (css) {
    const block = fence(css.n + 1);
    writeFileSync(join(OUT_DIR, `${name}.css`), block.body.join('\n').trimEnd() + '\n');
    cssLines = block.body.length;
  }

  report.push({
    component: name,
    jsxLines: jsx.body.length,
    cssLines,
    dependencies: deps ? deps.text.replace('Dependencies:', '').trim() : '(none)',
  });
}

console.table(report);
