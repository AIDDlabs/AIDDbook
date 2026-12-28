// Check the project documents: heading and purpose statement, length of files and sections, local links, and unique IDs.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { basename, posix } from 'node:path';

const maxLines = 100;
const maxSectionLines = 10;
// These files grow with each release, so they have no line limit.
const isCumulative = (file) => basename(file) === 'CHANGELOG.md';
// These files always stay separate, so their sections have no limit.
const hasFreeSections = (file) =>
  /^(BOARD|ROADMAP|FINDINGS|CHANGELOG)\.md$|\.(spec|request)\.md$/.test(basename(file)) ||
  /\/(archive|logs)\//.test(file);
// The user of a template adds these targets.
const templates = 'examples/templates/';
const templateTargets = new Set([templates + 'LICENSE']);
// Each project has its own IDs.
const projects = ['examples/AstroBookings/', templates, ''];

const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], { encoding: 'utf8' })
  .split('\n')
  .filter((file) => file && existsSync(file));
// Compare names with this list and not with the disk, because Windows ignores case and GitHub does not.
const targets = new Set(['.']);
for (const file of files) {
  for (let path = file; path !== '.'; path = posix.dirname(path)) targets.add(path);
}
const contents = new Map(
  files.filter((file) => /\.(md|feature|txt)$/.test(file)).map((file) => [file, readFileSync(file, 'utf8')]),
);
const markdown = [...contents.keys()].filter((file) => file.endsWith('.md'));
const errors = [];

function checkStart(file) {
  const lines = contents.get(file).split(/\r?\n/);
  const start = lines[0] === '---' ? lines.indexOf('---', 1) + 1 : 0;
  const content = lines.slice(start).filter((line) => line.trim() && !/^<!--.*-->$/.test(line.trim()));
  if (!content[0]?.startsWith('# ') || !content[1]?.startsWith('> ')) {
    errors.push(`${file}: start with "# " and a "> " purpose statement`);
  }
}

function checkLength(file) {
  const count = contents.get(file).trimEnd().split('\n').length;
  if (count > maxLines && !isCumulative(file)) errors.push(`${file}: ${count} lines, the limit is ${maxLines}`);
}

const withoutCode = (text) => text.replace(/^```[\s\S]*?^```/gm, '');

// Count the lines with text in each "## " section, without headings, comments, and code.
function checkSections(file) {
  if (hasFreeSections(file)) return;
  const text = withoutCode(contents.get(file)).replace(/<!--[\s\S]*?-->/g, '');
  for (const section of text.split(/^(?=## )/m).slice(1)) {
    const [heading, ...lines] = section.split(/\r?\n/);
    const count = lines.filter((line) => line.trim() && !/^#{1,6}\s/.test(line)).length;
    if (count > maxSectionLines)
      errors.push(`${file}: "${heading}" has ${count} lines, the limit is ${maxSectionLines}. Move it to its own file`);
  }
}

function anchors(file) {
  const found = new Set();
  for (const [, heading] of withoutCode(contents.get(file)).matchAll(/^#{1,6}\s+(.+?)\s*$/gm)) {
    const text = heading.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').toLowerCase();
    const slug = text.replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
    let name = slug;
    for (let copy = 1; found.has(name); copy += 1) name = `${slug}-${copy}`;
    found.add(name);
  }
  return found;
}

let linkCount = 0;
function checkLinks(file) {
  const text = withoutCode(contents.get(file))
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/`[^`\n]*`/g, '');
  for (const [, link] of text.matchAll(/\]\(([^)\s]+)\)/g)) {
    if (/^[a-z]+:/i.test(link) || link.includes('{')) continue;
    linkCount += 1;
    const [path, anchor] = link.split('#');
    const target = path ? posix.join(posix.dirname(file), decodeURIComponent(path)).replace(/\/$/, '') : file;
    if (templateTargets.has(target)) continue;
    if (!targets.has(target)) errors.push(`${file}: no target for ${link}`);
    else if (anchor && target.endsWith('.md') && !anchors(target).has(anchor))
      errors.push(`${file}: no heading for ${link}`);
  }
}

function checkIds() {
  const owners = new Map();
  const add = (id, kind, file) => {
    const key = `${projects.find((root) => file.startsWith(root))} ${kind} ${id}`;
    owners.set(key, [...(owners.get(key) ?? []), file]);
  };
  for (const [file, text] of contents) {
    const [, id, kind] = basename(file).match(/^([RSF]\d{4})\..+\.(request\.md|spec\.md|feature)$/) ?? [];
    if (id) add(id, kind, file);
    if (kind !== 'feature') continue;
    // The tags of a Scenario are on the lines directly above it.
    for (const [, tags] of text.matchAll(/((?:^[ \t]*@.*\r?\n)+)[ \t]*Scenario/gm)) {
      for (const [scenario] of tags.matchAll(/SC\d{4}/g)) add(scenario, 'Scenario', file);
    }
  }
  for (const [key, list] of owners) {
    if (list.length > 1) errors.push(`${key.trim()} is not unique: ${list.join(', ')}`);
  }
  return owners.size;
}

for (const file of markdown) {
  checkStart(file);
  checkSections(file);
}
for (const file of contents.keys()) {
  checkLength(file);
  checkLinks(file);
}
const idCount = checkIds();

if (errors.length) {
  console.error('Correct these documents:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`✓ ${markdown.length} Markdown documents, ${linkCount} local links, and ${idCount} IDs are correct`);
