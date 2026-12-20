// Check that each tracked Markdown document starts with one level 1 heading and a "> " purpose statement.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = execFileSync('git', ['ls-files', '*.md'], { encoding: 'utf8' }).split('\n').filter(Boolean);
const failures = files.filter((file) => {
  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  let index = 0;
  if (lines[0] === '---') index = lines.indexOf('---', 1) + 1;
  const content = lines.slice(index).filter((line) => line.trim() && !/^<!--.*-->$/.test(line.trim()));
  return !content[0]?.startsWith('# ') || !content[1]?.startsWith('> ');
});

if (failures.length) {
  console.error('Each Markdown document must start with "# " and a "> " purpose statement:');
  for (const file of failures) console.error('- ' + file);
  process.exit(1);
}
console.log(`✓ ${files.length} Markdown documents have a heading and a purpose statement`);
