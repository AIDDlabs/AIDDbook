import { catalogDocuments } from '../src/catalog-documents.mjs';
import config from '../astro.config.mjs';
import { aiddlabs, explainers, navigation } from '../src/explainers.mjs';

const home = new URL(config.base, config.site);
const output = new URL('../dist/', import.meta.url);

const routeNames = [aiddlabs, ...navigation].map(({ href }) => href);
const homePath = home.pathname;
const explainerPaths = explainers.map(({ href }) => new URL(href, home).pathname);
const expectedHeaderLinks = [homePath, ...routeNames.map(name => new URL(name, home).pathname)];

async function readNavigation(page) {
  const links = { header: [], directory: [], current: [], organization: [] };
  const pageUrl = new URL(page, home);
  const html = await Bun.file(new URL(page, output)).text();

  function destination(anchor) {
    return new URL(anchor.getAttribute('href'), pageUrl).pathname;
  }

  await new HTMLRewriter()
    .on('header a[href]', {
      element(anchor) {
        const path = destination(anchor);
        links.header.push(path);
        const isCurrent = anchor.getAttribute('aria-current') === 'page';
        if (isCurrent) {
          links.current.push(path);
        }
      },
    })
    .on('main nav a[href]', {
      element(anchor) {
        links.directory.push(destination(anchor));
      },
    })
    .on('footer a[href]', {
      element(anchor) {
        const href = anchor.getAttribute('href');
        const isOrganization = href === aiddlabs.organizationUrl;
        if (isOrganization) {
          links.organization.push(href);
        }
      },
    })
    .transform(new Response(html))
    .text();

  return links;
}

function expectLinks(actual, expected, label) {
  const matches = actual.length === expected.length &&
    expected.every((path, index) => actual[index] === path);
  if (!matches) {
    throw new Error(`${label}: expected ${expected.join(', ')}, got ${actual.join(', ')}`);
  }
}

const index = await readNavigation('index.html');
expectLinks(index.header, expectedHeaderLinks, 'Home navigation');
expectLinks(index.directory, explainerPaths, 'Home directory');
expectLinks(index.current, [homePath], 'Active home link');
expectLinks(index.organization, [aiddlabs.organizationUrl], 'Home organization link');

for (const name of routeNames) {
  const page = await readNavigation(name);
  expectLinks(page.header, expectedHeaderLinks, `${name} navigation`);
  expectLinks(page.current, [new URL(name, home).pathname], `${name} active link`);
  expectLinks(page.organization, [aiddlabs.organizationUrl], `${name} organization link`);
}

console.log(`Verified the home directory, navigation, and footer on ${routeNames.length + 1} pages.`);

// S0001R9: compare the catalog with the approved paths and classifications.
const spec = await Bun.file(new URL('../docs/programming/specs/S0001.public-guide.spec.md', import.meta.url)).text();
const catalog = spec.split('### Catalog')[1]?.split('### Change paths')[0];
const expectedRows = (catalog ?? '').split(/\r?\n/)
  .filter(line => line.startsWith('| `'))
  .map(line => line.split('|').slice(1, 5).map(cell => cell.trim().replaceAll('`', '')).join(' | '));
const actualRows = catalogDocuments.map(({ directory, name, areas, variants }) => {
  const scopes = [...new Set(variants.map(variant => variant.scope))];
  const evolution = variants.map(({ evolution, label }) => label ? `${evolution} (${label})` : evolution);
  return [directory + name, areas.join(', ') || '—', scopes.join(', '), evolution.join(', ')].join(' | ');
});
if (expectedRows.length !== 19) throw new Error('Expected 19 Catalog rows in S0001');
expectLinks(actualRows.sort(), expectedRows.sort(), 'S0001R9 Catalog');

const templatePaths = catalogDocuments.map(({ directory, name }) => directory + name);
for (const path of templatePaths) {
  const file = Bun.file(new URL('../templates/' + path, import.meta.url));
  if (!await file.exists()) throw new Error('Missing template: ' + path);
}
const catalogLinks = [];
await new HTMLRewriter()
  .on('.documents th a[target="_blank"]', {
    element(anchor) { catalogLinks.push(anchor.getAttribute('href')); },
  })
  .transform(new Response(await Bun.file(new URL('AIDD-Catalog.html', output)).text())).text();
expectLinks(catalogLinks, templatePaths.map(path => 'https://github.com/AIDDlabs/AIDDbook/blob/main/templates/' + path), 'Catalog templates');

const templateLinks = [];
for (const page of ['index.html', 'AIDD-Product.html', 'AIDD-Programming.html', 'AIDD-Process.html']) {
  const html = await Bun.file(new URL(page, output)).text();
  await new HTMLRewriter()
    .on('.document-preview a[target="_blank"]', {
      element(anchor) {
        const prefix = 'https://github.com/AIDDlabs/AIDDbook/blob/main/templates/';
        const href = anchor.getAttribute('href');
        if (href?.startsWith(prefix)) templateLinks.push(href.slice(prefix.length));
      },
    })
    .transform(new Response(html)).text();
}
expectLinks(templateLinks.sort(), [...templatePaths, 'docs/programming/specs/id.slug.spec.md'].sort(), 'Template links');
console.log(`Verified ${templatePaths.length} templates and ${templateLinks.length} preview links.`);
