// Each profile contains the documents of the profiles before it. "example" is a folder in examples/.
export const profiles = [
  {
    name: 'Lite',
    example: 'AstroNight',
    description: 'Context and the state of the work.',
    use: 'An event, a small tool, or the work of a team',
  },
  {
    name: 'Standard',
    example: 'AstroClub',
    description: 'Goals to follow, and changes that a person approves.',
    use: 'A course, a campaign, or an application that grows',
  },
  {
    name: 'Full',
    example: 'AstroBookings',
    description: 'Behavior, problems, and versions to keep.',
    use: 'A product with users and releases',
  },
];

// These documents have a template. "profile" is the first profile that has the document. "when" tells what starts a document. It is empty if each project starts with it.
export const catalogDocuments = [
  { directory: '', name: 'README.md', profile: 'Lite', area: '', group: 'Foundation', when: '' },
  {
    directory: '',
    name: 'MANUAL.md',
    profile: 'Full',
    area: 'Product',
    group: 'Foundation',
    when: 'Starts when users do several tasks',
  },
  { directory: '', name: 'AGENTS.md', profile: 'Lite', area: '', group: 'Foundation', when: '' },
  { directory: '', name: 'ROADMAP.md', profile: 'Standard', area: 'Product', group: 'Tracking', when: '' },
  {
    directory: '',
    name: 'FINDINGS.md',
    profile: 'Full',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first open problem',
  },
  { directory: '', name: 'STATUS.md', profile: 'Lite', area: 'Process', group: 'Tracking', when: '' },
  {
    directory: '',
    name: 'CHANGELOG.md',
    profile: 'Full',
    area: 'Process',
    group: 'Tracking',
    when: 'Starts with the first user change',
  },
  {
    directory: 'docs/product/features/',
    name: 'id.slug.feature',
    profile: 'Full',
    area: 'Product',
    group: 'Change',
    when: 'Recommended: agree on behavior and check it',
  },
  {
    directory: 'specs/',
    name: 'id.slug.spec.md',
    profile: 'Standard',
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
