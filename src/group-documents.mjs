// The documents of each group page, in the order of their previews. "source" is a path in examples/AstroBookings/.
export const groupDocuments = {
  foundation: [
    { id: 'readme', file: 'README.md', title: 'README', question: 'What is this project?', source: 'README.md' },
    { id: 'agents', file: 'AGENTS.md', title: 'AGENTS', question: 'What must an agent know?', source: 'AGENTS.md' },
    {
      id: 'brief',
      file: 'product.brief.md',
      title: 'Brief',
      question: 'What do we build, and why?',
      source: 'docs/product/product.brief.md',
    },
    {
      id: 'blueprint',
      file: 'programming.blueprint.md',
      title: 'Blueprint',
      question: 'How do we build it?',
      source: 'docs/programming/programming.blueprint.md',
    },
    {
      id: 'playbook',
      file: 'process.playbook.md',
      title: 'Playbook',
      question: 'How do we change it?',
      source: 'docs/process/process.playbook.md',
    },
  ],
  change: [
    {
      id: 'specs',
      file: 'specs/',
      pattern: 'id.slug.spec.md',
      title: 'Spec',
      question: 'What do we agree for this change?',
      source: 'docs/programming/specs/S0010.show-sold-out.spec.md',
    },
    {
      id: 'features',
      file: 'features/',
      pattern: 'id.slug.feature',
      title: 'Feature',
      question: 'How must it behave?',
      source: 'docs/product/features/F0001.sign-in.feature',
      context: 'Sign-in example',
    },
  ],
  tracking: [
    { id: 'roadmap', file: 'ROADMAP.md', title: 'Roadmap', question: 'What we want', source: 'ROADMAP.md' },
    { id: 'session', file: 'SESSION.txt', title: 'Session', question: 'What is in progress', source: 'SESSION.txt' },
    { id: 'findings', file: 'FINDINGS.md', title: 'Findings', question: 'What is wrong', source: 'FINDINGS.md' },
    { id: 'changelog', file: 'CHANGELOG.md', title: 'Changelog', question: 'What changed', source: 'CHANGELOG.md' },
  ],
};
