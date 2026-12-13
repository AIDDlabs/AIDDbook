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
