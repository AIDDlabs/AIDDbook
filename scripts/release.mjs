// Publish a release: bun run release <version> [--dry-run]. Run it only after the owner approves.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { git, preparePages } from './pages.mjs';
import { updateStarter } from './starter.mjs';

// A test can use a different address and a shorter wait.
const site = process.env.RELEASE_SITE ?? 'https://aiddlabs.github.io/AIDDbook/';
const waitSeconds = Number(process.env.RELEASE_WAIT ?? 180);
const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const version = args.find((arg) => !arg.startsWith('--'));
const tag = 'v' + version;

function stop(message) {
  console.error('Release stopped: ' + message);
  process.exit(1);
}

function isNewer(next, current) {
  const [a, b] = [next, current].map((value) => value.split('.').map(Number));
  const index = a.findIndex((part, place) => part !== b[place]);
  return index >= 0 && a[index] > b[index];
}

function runCheck() {
  const result = Bun.spawnSync(['bun', 'run', 'check'], { stdout: 'pipe', stderr: 'pipe' });
  if (!result.success) console.error(result.stdout.toString() + result.stderr.toString());
  return result.success;
}

function readState() {
  const manifest = readFileSync('package.json', 'utf8');
  const changelog = readFileSync('CHANGELOG.md', 'utf8');
  return { manifest, changelog, current: JSON.parse(manifest).version };
}

function checkRepository() {
  if (git(['branch', '--show-current']) !== 'main') stop('switch to main.');
  if (git(['status', '--porcelain'])) stop('the working tree has changes. Commit them first.');
  git(['fetch', '--quiet', '--tags', 'origin']);
  if (git(['rev-list', '--count', 'main..origin/main']) !== '0') stop('origin/main has new commits. Pull them first.');
}

// Set the version in both files. Restore them if the check fails or if this is a dry run.
function makeReleaseCommit({ manifest, changelog, current }) {
  const [, notes] = changelog.match(/^## Unreleased\r?\n([\s\S]*?)(?=^## )/m) ?? [];
  if (!notes?.trim()) stop('write the changes under "## Unreleased" in CHANGELOG.md.');
  const date = new Date().toLocaleDateString('sv-SE');
  writeFileSync('package.json', manifest.replace(`"version": "${current}"`, `"version": "${version}"`));
  writeFileSync('CHANGELOG.md', changelog.replace(/^## Unreleased/m, `## ${version} · ${date}`));
  const passed = runCheck();
  if (!passed || isDryRun) {
    writeFileSync('package.json', manifest);
    writeFileSync('CHANGELOG.md', changelog);
  }
  if (!passed) stop('bun run check failed. No file changed.');
  if (isDryRun) return;
  const evidence = [
    'Reason: publish the changes in the changelog.',
    'Evidence: bun run check passed.',
    'Not checked before the release: the public pages. The release command compares them later.',
  ].join('\n');
  git(['commit', '--quiet', '-m', `chore: release ${version}`, '-m', evidence, '--', 'package.json', 'CHANGELOG.md']);
}

const normalize = (buffer) => Buffer.from(buffer).toString('latin1').replaceAll('\r', '');

async function findDifferences(files) {
  const results = await Promise.all(
    files.map(async (file) => {
      try {
        const response = await fetch(`${site}${file}?release=${Date.now()}`);
        const matches =
          response.ok && normalize(await response.arrayBuffer()) === normalize(readFileSync('dist/' + file));
        return matches ? '' : file;
      } catch {
        return file;
      }
    }),
  );
  return results.filter(Boolean);
}

// GitHub Pages needs some time to publish.
async function comparePublicSite() {
  const files = readdirSync('dist', { recursive: true })
    .map((file) => file.replaceAll('\\', '/'))
    .filter((file) => /\.\w+$/.test(file) && file !== '.nojekyll');
  const limit = Date.now() + waitSeconds * 1000;
  let different = await findDifferences(files);
  while (different.length && Date.now() < limit) {
    await Bun.sleep(5000);
    different = await findDifferences(files);
  }
  if (different.length)
    stop(`${tag} is on GitHub, but these public files do not match the build: ${different.join(', ')}`);
  console.log(`✓ ${files.length} public files match the build`);
}

if (!/^\d+\.\d+\.\d+$/.test(version ?? '')) stop('give a version, for example: bun run release 0.12.0');
checkRepository();
const state = readState();
const isContinued = state.current === version && state.changelog.includes(`## ${version} · `);
const taggedCommit = git(['tag', '--list', tag]) && git(['rev-list', '-n', '1', tag]);
if (taggedCommit && taggedCommit !== git(['rev-parse', 'HEAD'])) stop(`${tag} is on a different commit.`);
if (isContinued) {
  console.log(`Continue the release of ${tag}.`);
  if (!runCheck()) stop('bun run check failed.');
} else {
  if (!isNewer(version, state.current)) stop(`the version must be newer than ${state.current}.`);
  makeReleaseCommit(state);
}
if (isDryRun) {
  console.log(`✓ Dry run of ${tag} passed. Nothing changed.`);
  process.exit(0);
}
git(['push', '--quiet', 'origin', 'main']);
await preparePages();
git(['push', '--quiet', 'origin', 'gh-pages']);
// Before the tag, because an agent in the cloud cannot push the tag.
try {
  updateStarter(version);
} catch (error) {
  stop(`AIDDbase is not updated: ${error.message}. Correct the cause, and run the same command again.`);
}
console.log('✓ AIDDbase has the current templates');
if (!taggedCommit) git(['tag', tag]);
git(['push', '--quiet', 'origin', tag]);
console.log(`✓ main, gh-pages, and ${tag} are on GitHub`);
await comparePublicSite();
