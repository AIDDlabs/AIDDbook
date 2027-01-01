// Complete a release on GitHub: compare the public site with gh-pages, and then add the tag. The workflow "Release" runs it.
import { readFileSync } from 'node:fs';
import { git } from './pages.mjs';

// A test can use a different address and a shorter wait.
const site = process.env.RELEASE_SITE ?? 'https://aiddlabs.github.io/AIDDbook/';
const limit = Date.now() + Number(process.env.RELEASE_WAIT ?? 600) * 1000;
const pages = 'refs/remotes/origin/gh-pages';
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));

function stop(message) {
  console.error('Release not completed: ' + message);
  process.exit(1);
}

// The bytes, because some files are not text.
const readPage = (file) => Bun.spawnSync(['git', 'show', `${pages}:${file}`]).stdout;

async function matches(file) {
  try {
    const response = await fetch(`${site}${file}?release=${Date.now()}`);
    return response.ok && Buffer.from(await response.arrayBuffer()).equals(readPage(file));
  } catch {
    return false;
  }
}

// The release command pushes gh-pages after main, and GitHub Pages needs some time to publish.
async function findProblem() {
  git(['fetch', '--quiet', 'origin', `+refs/heads/gh-pages:${pages}`]);
  if (!readPage('index.html').toString().includes(`>v${version}<`)) return `gh-pages does not have version ${version}.`;
  const files = git(['ls-tree', '-r', '--name-only', pages])
    .split('\n')
    .filter((file) => file !== '.nojekyll');
  const results = await Promise.all(files.map(matches));
  const different = files.filter((file, index) => !results[index]);
  if (different.length) return `these public files do not match gh-pages: ${different.join(', ')}`;
  console.log(`✓ ${files.length} public files match gh-pages`);
  return '';
}

// Also a release before this one that has no tag.
function addTags() {
  const last = git(['describe', '--tags', '--abbrev=0', '--match', 'v*']);
  for (const line of git(['log', '--reverse', '--format=%H %s', `${last}..HEAD`]).split('\n')) {
    const [, commit, number] = line.match(/^(\w+) chore: release (\d+\.\d+\.\d+)$/) ?? [];
    if (!commit) continue;
    git(['push', '--quiet', 'origin', `${commit}:refs/tags/v${number}`]);
    console.log(`✓ v${number} is on GitHub`);
  }
}

if (git(['log', '-1', '--format=%s']) !== `chore: release ${version}`) stop('the last commit is not a release.');
let problem = await findProblem();
while (problem && Date.now() < limit) {
  await Bun.sleep(5000);
  problem = await findProblem();
}
if (problem) stop(problem);
addTags();
