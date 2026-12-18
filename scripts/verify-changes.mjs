import { readdir, readFile } from 'node:fs/promises';

const root = new URL('../docs/', import.meta.url);
const entities = new Map();
const reports = [];
const links = [];
const requests = new Map();
const slug = '[a-z0-9]+(?:-[a-z0-9]+)*';
const open = new Set(['draft', 'active']);

function check(condition, message) {
  if (!condition) throw new Error(message);
}

function register(id, path) {
  check(!entities.has(id), `Duplicate ID ${id} in ${path}`);
  entities.set(id, path);
}

for (const [kind, prefix] of [['process/requests', 'R'], ['programming/specs', 'S']]) {
  for (const archive of ['', 'archive/']) {
    const directory = kind + '/' + archive;
    for (const name of await readdir(new URL(directory, root))) {
      const path = directory + name;
      if (name.endsWith('.report.md')) {
        const match = /^(R\d{4})\.report\.md$/.exec(name);
        check(prefix === 'R' && match, `Invalid Report path ${path}`);
        reports.push([match[1], directory, path]);
        continue;
      }
      const suffix = prefix === 'R' ? 'request' : 'spec';
      if (!name.endsWith(`.${suffix}.md`)) continue;
      const match = new RegExp(`^(${prefix}\\d{4})\\.(${slug})\\.${suffix}\\.md$`).exec(name);
      const content = await readFile(new URL(path, root), 'utf8');
      const metadata = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(content);
      check(match && metadata, `Invalid name or missing metadata in ${path}`);
      const [, id, documentSlug] = match;
      const fields = Bun.YAML.parse(metadata[1]);
      check(fields.id === id && fields.slug === documentSlug, `Identity mismatch in ${path}`);
      check(Object.keys(fields).every(key => ['id', 'slug', 'type', 'impact', 'status', 'related'].includes(key)), `Unknown metadata in ${path}`);
      check([...open, 'done', 'failed'].includes(fields.status), `Invalid status in ${path}`);
      check(!archive || !open.has(fields.status), `Open archived record ${path}`);
      check(prefix !== 'R' || Boolean(archive) !== open.has(fields.status), `Request status and path disagree in ${path}`);
      check((prefix === 'S' && fields.type === undefined) || ['feat', 'fix', 'refactor', 'test', 'docs', 'chore'].includes(fields.type), `Invalid type in ${path}`);
      check((prefix === 'S' && fields.impact === undefined) || ['low', 'medium', 'high'].includes(fields.impact), `Invalid impact in ${path}`);
      register(id, path);
      if (fields.related !== undefined) {
        check(Array.isArray(fields.related) && new Set(fields.related).size === fields.related.length, `Invalid related list in ${path}`);
        for (const target of fields.related) {
          check(typeof target === 'string' && target !== id, `Invalid link in ${path}`);
          links.push([id, target, path]);
        }
      }
      if (prefix === 'R') {
        requests.set(id, { directory, status: fields.status });
      } else {
        const solution = content.split(/^## (?:Solution|Verification)\s*$/m)[1] ?? '';
        const criteria = [...solution.matchAll(/^\s*- \*\*(R[1-9])\.\*\*/gm)];
        check(criteria.length > 0 && criteria.length <= 9, `Expected 1–9 requirements in ${path}`);
        for (const criterion of criteria) register(id + criterion[1], path);
      }
    }
  }
}

for (const name of await readdir(new URL('product/features/', root))) {
  if (!name.endsWith('.feature')) continue;
  const path = 'product/features/' + name;
  const match = new RegExp(`^(F\\d{4})\\.${slug}\\.feature$`).exec(name);
  check(match, `Invalid Feature name ${path}`);
  const content = await readFile(new URL(path, root), 'utf8');
  const features = [...content.matchAll(/^([ \t]*@[^\r\n]+)\r?\n[ \t]*Feature:/gm)];
  check(features.length === 1 && (content.match(/^\s*Feature:/gm) ?? []).length === 1, `Expected one tagged Feature in ${path}`);
  const tags = features[0][1].trim().split(/\s+/);
  const [, id] = match;
  const specs = tags.filter(tag => /^@S\d{4}$/.test(tag));
  check(tags.filter(tag => /^@F\d{4}$/.test(tag)).join() === '@' + id && specs.length <= 1, `Invalid Feature tags in ${path}`);
  register(id, path);
  for (const tag of specs) links.push([id, tag.slice(1), path]);
  const scenarios = [...content.matchAll(/^([ \t]*@[^\r\n]+)\r?\n[ \t]*Scenario(?: Outline)?:/gm)];
  check(scenarios.length && scenarios.length === (content.match(/^\s*Scenario(?: Outline)?:/gm) ?? []).length, `Expected tagged Scenarios in ${path}`);
  for (const scenario of scenarios) {
    const tags = scenario[1].trim().split(/\s+/);
    const ids = tags.filter(tag => /^@SC\d{4}$/.test(tag));
    check(ids.length === 1, `Expected one Scenario ID in ${path}`);
    const scenarioId = ids[0].slice(1);
    register(scenarioId, path);
    for (const tag of tags.filter(tag => /^@S\d{4}R[1-9]$/.test(tag))) {
      links.push([scenarioId, tag.slice(1), path]);
    }
  }
}

const activeCycles = new Map();
for (const [source, target, path] of links) {
  check(entities.has(target), `Unknown ID ${target} in ${path}`);
  const [request, spec] = requests.has(source) ? [source, target] : [target, source];
  if (!/^S\d{4}$/.test(spec) || !open.has(requests.get(request)?.status)) continue;
  check(!activeCycles.has(spec) || activeCycles.get(spec) === request, `Overlapping cycles for ${spec}`);
  activeCycles.set(spec, request);
}
for (const [id, directory, path] of reports) {
  check(requests.get(id)?.directory === directory, `Missing adjacent Request for ${path}`);
}

console.log(`Verified ${entities.size} Change IDs, ${links.length} link declarations, and ${reports.length} Reports.`);

// SC0013: findings can exist without a Request. Keep their results after resolution.
async function verifyIssueLog(path) {
  const content = await readFile(new URL('../' + path, import.meta.url), 'utf8');
  const [header, separator, ...rows] = content.split(/\r?\n/)
    .filter(line => line.startsWith('|'))
    .map(line => line.trim().slice(1, -1).split(/(?<!\\)\|/).map(cell => cell.trim()));
  check(header?.join('|') === 'ID|Type|Status|Finding|References|Result' &&
    separator?.length === 6 && separator.every(cell => /^:?-{3,}:?$/.test(cell)), 'Invalid table in ' + path);
  const findings = new Map();
  for (const row of rows) {
    const [id, type, status, finding, references, result] = row;
    check(row.length === 6 && /^I\d{4}$/.test(id) && !findings.has(id), 'Invalid or duplicate ID in ' + path + ': ' + id);
    check(['functional', 'implementation'].includes(type) && ['open', 'resolved'].includes(status) &&
      finding && references && (status !== 'resolved' || result), 'Invalid finding in ' + path + ': ' + id);
    findings.set(id, status);
  }
  return findings;
}

await verifyIssueLog('ISSUELOG.md');
const exampleFindings = await verifyIssueLog('examples/AstroBookings/ISSUELOG.md');
check(exampleFindings.get('I0001') === 'resolved' && exampleFindings.has('I0002'), 'Missing AstroBookings findings for SC0013');
console.log('Verified the project and AstroBookings issue logs.');
