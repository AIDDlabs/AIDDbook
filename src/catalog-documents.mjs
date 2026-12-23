// These documents have a template. "when" tells what starts a tracking document, or when a change needs a document.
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
  { directory: '', name: 'SESSION.txt', area: 'Process', group: 'Tracking', when: 'Starts with the first open work' },
  {
    directory: '',
    name: 'CHANGELOG.md',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first user change',
  },
  { directory: 'docs/product/', name: 'product.brief.md', area: 'Product', group: 'Foundation', when: '' },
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
    when: '',
  },
  {
    directory: 'docs/programming/specs/',
    name: 'id.slug.spec.md',
    area: 'Programming',
    group: 'Change',
    when: 'The change does not fit in the conversation',
  },
  { directory: 'docs/process/', name: 'process.playbook.md', area: 'Process', group: 'Foundation', when: '' },
];

// All other documents are optional. They have no template, path, or format. "example" is a path in AstroBookings.
export const optionalDocuments = [
  { name: 'Glossary', when: 'People use a term in different ways', example: 'docs/product/glossary.md' },
  { name: 'Design system', when: 'There is a user interface', example: 'docs/product/DESIGN.md' },
  {
    name: 'Entity-relationship diagram',
    when: 'Rules connect several entities',
    example: 'docs/product/domain.diagram.md',
  },
  {
    name: 'Architecture diagram',
    when: 'Several components exchange data',
    example: 'docs/programming/architecture.diagram.md',
  },
  { name: 'ADR', when: 'A technical decision must last', example: 'docs/programming/ADR.md' },
];
