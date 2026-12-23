// Check that public/llms.txt follows the llms.txt format and that each link has a target.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';

const raw = 'https://raw.githubusercontent.com/AIDDlabs/AIDDbook/main/';
const site = 'https://aiddlabs.github.io/AIDDbook/';
const lines = readFileSync('public/llms.txt', 'utf8').split(/\r?\n/);
const tracked = new Set(execFileSync('git', ['ls-files'], { encoding: 'utf8' }).split('\n'));
const errors = [];

if (!lines[0].startsWith('# ')) errors.push('The first line must be a level 1 heading.');
if (
  !lines.find((line) => line.trim())?.startsWith('# ') ||
  !lines
    .slice(1)
    .find((line) => line.trim())
    ?.startsWith('> ')
) {
  errors.push('A "> " summary must follow the heading.');
}

const links = [...lines.join('\n').matchAll(/\]\((https?:[^)]+)\)/g)].map((match) => match[1]);
for (const link of links) {
  if (link.startsWith(raw)) {
    if (!tracked.has(link.slice(raw.length))) errors.push('No repository file for ' + link);
  } else if (link.startsWith(site)) {
    const page = link.slice(site.length) || 'index.html';
    if (!existsSync('dist/' + page)) errors.push('No built page for ' + link);
  } else {
    errors.push('Unknown link target: ' + link);
  }
}

if (errors.length) {
  console.error('public/llms.txt:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`✓ llms.txt has ${links.length} links with targets`);
