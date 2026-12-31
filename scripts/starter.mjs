// Make AIDDbase, the starter repository, the same as examples/templates/ in the release commit.
import { git } from './pages.mjs';

const branch = 'refs/heads/main';

// The address uses the same protocol as origin. A test can use a different one.
function findStarter() {
  if (process.env.RELEASE_STARTER) return process.env.RELEASE_STARTER;
  const origin = git(['remote', 'get-url', 'origin']);
  const starter = origin.replace(/aiddbook(\.git)?\/?$/i, 'AIDDbase$1');
  if (starter === origin) throw new Error(`no address for AIDDbase from ${origin}`);
  return starter;
}

export function updateStarter(version) {
  const starter = findStarter();
  const tree = git(['rev-parse', 'HEAD:examples/templates']);
  // Empty before the first release.
  const [parent] = git(['ls-remote', starter, branch]).split(/\s/);
  if (parent) {
    git(['fetch', '--quiet', '--no-tags', starter, branch]);
    if (git(['rev-parse', `${parent}^{tree}`]) === tree) return;
  }
  const parents = parent ? ['-p', parent] : [];
  const commit = git(['commit-tree', tree, ...parents, '-m', `chore: release ${version}`]);
  git(['push', '--quiet', starter, `${commit}:${branch}`]);
}
