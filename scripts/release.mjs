// Publish a release: bun run release <version> [--dry-run]. Run it only after the owner approves.
import { readFileSync, writeFileSync } from 'node:fs';
import { git, preparePages } from './pages.mjs';
import { updateStarter } from './starter.mjs';

const workflow = 'https://github.com/AIDDlabs/AIDDbook/actions/workflows/release.yml';
// A test can use a shorter wait.
const waitSeconds = Number(process.env.RELEASE_WAIT ?? 900);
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
  // Name gh-pages, because a clone with only main does not update it.
  git(['fetch', '--quiet', '--tags', 'origin', 'main', '+refs/heads/gh-pages:refs/remotes/origin/gh-pages']);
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
    'Not checked before the release: the public pages. The workflow compares them before it adds the tag.',
  ].join('\n');
  git(['commit', '--quiet', '-m', `chore: release ${version}`, '-m', evidence, '--', 'package.json', 'CHANGELOG.md']);
}

// The workflow "Release" compares the public site, and then adds the tag. Thus the tag tells that the release is complete.
async function waitForTag() {
  const commit = git(['rev-parse', 'HEAD']);
  const limit = Date.now() + waitSeconds * 1000;
  const isTagged = () => git(['ls-remote', 'origin', `refs/tags/${tag}`]).startsWith(commit);
  while (!isTagged()) {
    if (Date.now() > limit)
      stop(`GitHub did not add ${tag}. See the cause in ${workflow}, and run the workflow again.`);
    await Bun.sleep(5000);
  }
  git(['fetch', '--quiet', '--tags', 'origin']);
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
try {
  updateStarter(version);
} catch (error) {
  stop(`AIDDbase is not updated: ${error.message}. Correct the cause, and run the same command again.`);
}
console.log('✓ AIDDbase has the current templates');
console.log(`GitHub checks the release and adds ${tag}. Wait some minutes.`);
await waitForTag();
console.log(`✓ main, gh-pages, and ${tag} are on GitHub, and the public files match`);
