// These documents have a template. "when" tells what starts a document. It is empty if each project starts with it.
export const catalogDocuments = [
  { directory: '', name: 'README.md', area: '', group: 'Foundation', when: '' },
  { directory: '', name: 'AGENTS.md', area: '', group: 'Foundation', when: '' },
  { directory: '', name: 'ROADMAP.md', area: 'Product', group: 'Tracking', when: 'Starts with the first goal' },
  {
    directory: '',
    name: 'FINDINGS.md',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first open problem',
  },
  { directory: '', name: 'BOARD.md', area: 'Process', group: 'Tracking', when: 'Starts with the first open work' },
  {
    directory: '',
    name: 'CHANGELOG.md',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first user change',
  },
  {
    directory: 'docs/product/',
    name: 'product.brief.md',
    area: 'Product',
    group: 'Foundation',
    when: 'Starts when Product has more than 10 lines in AGENTS.md',
  },
  {
    directory: 'docs/product/features/',
    name: 'id.slug.feature',
    area: 'Product',
    group: 'Change',
    when: 'Recommended: agree on behavior and check it',
  },
  {
    directory: 'docs/programming/',
    name: 'programming.blueprint.md',
    area: 'Programming',
    group: 'Foundation',
    when: 'Starts when Programming has more than 10 lines in AGENTS.md',
  },
  {
    directory: 'docs/programming/specs/',
    name: 'id.slug.spec.md',
    area: 'Programming',
    group: 'Change',
    when: 'The change does not fit in the conversation',
  },
  { directory: 'docs/process/', name: 'process.playbook.md', area: 'Process', group: 'Foundation', when: '' },
  { directory: 'docs/process/', name: 'documents.md', area: 'Process', group: 'Foundation', when: '' },
];

// All other documents are optional. They have no template, path, or format.
export const optionalDocuments = [
  { name: 'Glossary', when: 'People use a term in different ways' },
  { name: 'Design system', when: 'There is a user interface' },
  {
    name: 'Entity-relationship diagram',
    when: 'Rules connect several entities',
  },
  {
    name: 'Architecture diagram',
    when: 'Several components exchange data',
  },
  { name: 'ADR', when: 'A technical decision must last' },
];
