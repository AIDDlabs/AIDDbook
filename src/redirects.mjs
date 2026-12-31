// The new place of the content that moved. The key '' is the address without a section, or with an unknown section.
const types = 'AIDD-Catalog.html#document-types';
const optional = 'AIDD-Catalog.html#optional';
const status = 'AIDD-Tracking.html#status';
const steps = 'AIDD-Change.html#living-document';

const foundation = Object.fromEntries(
  ['foundation', 'readme', 'agents'].map((id) => ['#' + id, 'AIDD-Foundation.html#' + id]),
);

export const removedPages = {
  'AIDD-Context': {
    ...foundation,
    '': foundation['#foundation'],
    '#project': types,
    '#framework': status,
  },
  'AIDD-Product': {
    '': 'AIDD-Foundation.html#product',
    '#features': 'AIDD-Change.html#features',
    '#roadmap': 'AIDD-Tracking.html#roadmap',
    '#diagram': optional,
    '#glossary': optional,
    '#design': optional,
  },
  'AIDD-Programming': {
    '': 'AIDD-Foundation.html#programming',
    '#specs': 'AIDD-Change.html#specs',
    '#diagram': optional,
    '#adr': 'AIDD-Foundation.html#programming',
  },
  'AIDD-Process': {
    '': 'AIDD-Foundation.html#process',
    '#session': status,
    '#workflow': status,
    '#findings': 'AIDD-Tracking.html#findings',
    '#changelog': 'AIDD-Tracking.html#changelog',
  },
  'AIDD-Workflow': { '': status },
  'AIDD-Documentation': {
    '': types,
    '#foundation': foundation['#foundation'],
    '#continuity-title': status,
  },
  'AIDD-Verification': { '': steps, '#verification-report': status },
  'AIDD-Project': { '': types },
};

// Sections that moved from a page that still exists. The key is the section name of the page.
export const movedSections = {
  home: {
    '#entry-points': foundation['#foundation'],
    '#readme': foundation['#readme'],
    '#agents': foundation['#agents'],
  },
  foundation: {
    '#five-documents': 'AIDD-Foundation.html#foundation-documents',
    '#project': types,
    '#framework': status,
    '#agent-needs': foundation['#agents'],
    '#brief': 'AIDD-Foundation.html#product',
    '#blueprint': 'AIDD-Foundation.html#programming',
    '#playbook': 'AIDD-Foundation.html#process',
    '#documents': 'AIDD-Foundation.html#size',
  },
  tracking: { '#board': status, '#session': status, '#verification-report': status },
  change: { '#verification': steps, '#agent-needs': foundation['#agents'], '#verification-report': status },
};
