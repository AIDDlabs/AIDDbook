// These documents have a template. "when" tells what starts a document. It is empty if each project starts with it.
export const catalogDocuments = [
  { directory: '', name: 'README.md', area: '', group: 'Foundation', when: '' },
  {
    directory: '',
    name: 'MANUAL.md',
    area: 'Product',
    group: 'Foundation',
    when: 'Starts when users do several tasks',
  },
  { directory: '', name: 'AGENTS.md', area: '', group: 'Foundation', when: '' },
  { directory: '', name: 'ROADMAP.md', area: 'Product', group: 'Tracking', when: '' },
  {
    directory: '',
    name: 'FINDINGS.md',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first open problem',
  },
  { directory: '', name: 'STATUS.md', area: 'Process', group: 'Tracking', when: 'Starts with the first open work' },
  {
    directory: '',
    name: 'CHANGELOG.md',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first user change',
  },
  {
    directory: 'docs/product/features/',
    name: 'id.slug.feature',
    area: 'Product',
    group: 'Change',
    when: 'Recommended: agree on behavior and check it',
  },
  {
    directory: 'docs/programming/specs/',
    name: 'id.slug.spec.md',
    area: 'Programming',
    group: 'Change',
    when: 'The change does not fit in the conversation, or a person must approve it',
  },
];

// These files have no template, because each one is a section that moved from AGENTS.md.
export const sectionFiles = ['docs/PRODUCT.md', 'docs/PROGRAMMING.md', 'docs/PROCESS.md'];

// All other documents are optional. They have no template, path, or format.
export const optionalDocuments = [
  { name: 'Glossary', when: 'The terms do not fit in Domain, in AGENTS.md' },
  { name: 'Design system', when: 'There is a user interface' },
  {
    name: 'Entity-relationship diagram',
    when: 'Rules connect several entities',
  },
  {
    name: 'Architecture diagram',
    when: 'Several components exchange data',
  },
];
