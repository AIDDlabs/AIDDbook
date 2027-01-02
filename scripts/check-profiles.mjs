// Check that the templates, the Catalog, and the examples agree on the profiles.
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { catalogDocuments, profiles } from '../src/catalog-documents.mjs';

const templates = 'examples/templates/';
const marks = [...profiles.map(({ name }) => name), 'Software', 'No software'];
const level = (profile) => profiles.findIndex(({ name }) => name === profile);
const files = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard', 'examples'], {
  encoding: 'utf8',
})
  .split('\n')
  .filter((file) => file && existsSync(file));
const errors = [];

// The name that a text uses for each document.
const words = {
  'id.slug.feature': /\b(Features? (in|current)|Scenarios?)\b/,
  'id.slug.spec.md': /\bSpecs?\b/,
};
const wordOf = (name) => words[name] ?? new RegExp(`\\b${name.replace('.md', '')}\\b`);

// A mark at the end of a line tells where it applies. A line without a mark applies to all.
function marksOf(line) {
  const [, list] = line.match(/\S.*<!-- ([^>]+) -->$/) ?? [];
  return list?.split(', ') ?? [];
}

function checkMarks(file) {
  const base = level(catalogDocuments.find(({ directory, name }) => directory + name === file).profile);
  const lines = readFileSync(templates + file, 'utf8').split(/\r?\n/);
  // In README, only the lines after the fence are a template. The others are the guide of AIDDbase.
  const start = lines.indexOf('````markdown');
  lines.forEach((line, index) => {
    if (index < start || line.startsWith('<!--')) return;
    const found = marksOf(line);
    for (const mark of found) {
      if (!marks.includes(mark)) errors.push(`${templates}${file}:${index + 1}: unknown mark "${mark}"`);
    }
    const levels = found.map(level).filter((value) => value >= 0);
    const lowest = levels.length ? Math.min(...levels) : base;
    for (const { name, profile } of catalogDocuments) {
      if (level(profile) > lowest && wordOf(name).test(line)) {
        errors.push(`${templates}${file}:${index + 1}: names ${name}, which ${profiles[lowest].name} does not have`);
      }
    }
  });
}

function checkTemplates() {
  const found = files.filter((file) => file.startsWith(templates)).map((file) => file.slice(templates.length));
  const paths = catalogDocuments.map(({ directory, name }) => directory + name);
  for (const file of found) if (!paths.includes(file)) errors.push(`${templates}${file}: not in the Catalog`);
  for (const path of paths) if (!found.includes(path)) errors.push(`${templates}${path}: no template`);
}

// The guide of AIDDbase and the README of this project give the same prompt.
function checkPrompt() {
  const [prompt, copy] = ['README.md', templates + 'README.md'].map(
    (file) => readFileSync(file, 'utf8').match(/```text\r?\n(.+)/)?.[1],
  );
  if (!prompt || prompt !== copy) errors.push(`${templates}README.md: the prompt is not the same as in README.md`);
}

// An example has all the documents of its profile that do not wait for content, and none of a higher one.
function checkExample({ name, example }) {
  const root = `examples/${example}/`;
  const found = files.filter((file) => file.startsWith(root)).map((file) => file.slice(root.length));
  if (!found.includes('AGENTS.md')) return errors.push(`${root}: no AGENTS.md`);
  if (!readFileSync(root + 'AGENTS.md', 'utf8').includes(`AIDD profile ${name}.`)) {
    errors.push(`${root}AGENTS.md: must tell that the profile is ${name}`);
  }
  for (const { directory, name: file, profile, when } of catalogDocuments) {
    const extension = file.slice('id.slug'.length);
    const hasDocument = directory
      ? found.some((path) => path.startsWith(directory) && path.endsWith(extension))
      : found.includes(file);
    const isHigher = level(profile) > level(name);
    if (hasDocument && isHigher) errors.push(`${root}${directory}${file}: ${name} does not have it`);
    if (!hasDocument && !isHigher && !when) errors.push(`${root}${file}: ${name} must have it`);
  }
}

checkTemplates();
checkPrompt();
for (const file of ['AGENTS.md', 'README.md', 'STATUS.md', 'ROADMAP.md']) checkMarks(file);
profiles.forEach(checkExample);

if (errors.length) {
  console.error('Correct the profiles:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`✓ ${profiles.length} profiles agree in the templates, the Catalog, and the examples`);
