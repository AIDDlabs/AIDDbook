// The documents of each group page, in the order of their previews. "source" is a path in examples/AstroBookings/.
export const groupDocuments = {
  foundation: [
    { id: 'readme', file: 'README.md', title: 'README', source: 'README.md' },
    { id: 'agents', file: 'AGENTS.md', title: 'AGENTS', source: 'AGENTS.md' },
    {
      id: 'playbook',
      file: 'process.playbook.md',
      title: 'Playbook',
      source: 'docs/process/process.playbook.md',
    },
    {
      id: 'documents',
      file: 'documents.md',
      title: 'Documents',
      source: 'docs/process/documents.md',
    },
    {
      id: 'brief',
      file: 'product.brief.md',
      title: 'Brief',
      source: 'docs/product/product.brief.md',
    },
    {
      id: 'blueprint',
      file: 'programming.blueprint.md',
      title: 'Blueprint',
      source: 'docs/programming/programming.blueprint.md',
    },
  ],
  change: [
    {
      id: 'specs',
      file: 'specs/',
      pattern: 'id.slug.spec.md',
      title: 'Spec',
      source: 'docs/programming/specs/S0010.show-sold-out.spec.md',
    },
    {
      id: 'features',
      file: 'features/',
      pattern: 'id.slug.feature',
      title: 'Feature',
      source: 'docs/product/features/F0001.sign-in.feature',
      context: 'Sign-in example',
    },
  ],
  tracking: [
    { id: 'roadmap', file: 'ROADMAP.md', title: 'Roadmap', source: 'ROADMAP.md' },
    { id: 'board', file: 'BOARD.md', title: 'Board', source: 'BOARD.md' },
    { id: 'findings', file: 'FINDINGS.md', title: 'Findings', source: 'FINDINGS.md' },
    { id: 'changelog', file: 'CHANGELOG.md', title: 'Changelog', source: 'CHANGELOG.md' },
  ],
};
