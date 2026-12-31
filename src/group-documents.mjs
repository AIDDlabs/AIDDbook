// The documents of each group page, in the order of their previews. "source" is a path in examples/AstroBookings/.
export const groupDocuments = {
  foundation: [
    { id: 'readme', file: 'README.md', title: 'README', source: 'README.md' },
    { id: 'manual', file: 'MANUAL.md', title: 'MANUAL', source: 'MANUAL.md' },
    { id: 'agents', file: 'AGENTS.md', title: 'AGENTS', source: 'AGENTS.md' },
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
    { id: 'roadmap', file: 'ROADMAP.md', title: 'ROADMAP', source: 'ROADMAP.md' },
    { id: 'status', file: 'STATUS.md', title: 'STATUS', source: 'STATUS.md' },
    { id: 'findings', file: 'FINDINGS.md', title: 'FINDINGS', source: 'FINDINGS.md' },
    { id: 'changelog', file: 'CHANGELOG.md', title: 'CHANGELOG', source: 'CHANGELOG.md' },
  ],
};
