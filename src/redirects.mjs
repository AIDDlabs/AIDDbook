// The new place of the content that moved. The key '' is the address without a section, or with an unknown section.
const types = 'AIDD-Catalog.html#document-types';
const optional = 'AIDD-Catalog.html#optional';
const session = 'AIDD-Tracking.html#session';
const steps = 'AIDD-Change.html#living-document';

const foundation = Object.fromEntries(
  ['foundation', 'readme', 'agents'].map((id) => ['#' + id, 'AIDD-Foundation.html#' + id]),
);

export const removedPages = {
  'AIDD-Context': {
    ...foundation,
    '': foundation['#foundation'],
    '#project': types,
    '#framework': session,
  },
  'AIDD-Product': {
    '': 'AIDD-Foundation.html#brief',
    '#features': 'AIDD-Change.html#features',
    '#roadmap': 'AIDD-Tracking.html#roadmap',
    '#diagram': optional,
    '#glossary': optional,
    '#design': optional,
  },
  'AIDD-Programming': {
    '': 'AIDD-Foundation.html#blueprint',
    '#specs': 'AIDD-Change.html#specs',
    '#diagram': optional,
    '#adr': optional,
  },
  'AIDD-Process': {
    '': 'AIDD-Foundation.html#playbook',
    '#session': session,
    '#workflow': session,
    '#findings': 'AIDD-Tracking.html#findings',
    '#changelog': 'AIDD-Tracking.html#changelog',
  },
  'AIDD-Workflow': { '': session },
  'AIDD-Documentation': {
    '': types,
    '#foundation': foundation['#foundation'],
    '#continuity-title': session,
  },
  'AIDD-Verification': { '': steps, '#verification-report': session },
  'AIDD-Project': { '': types },
};

// Sections that moved from a page that still exists. The key is the section name of the page.
export const movedSections = {
  home: {
    '#entry-points': foundation['#foundation'],
    '#readme': foundation['#readme'],
    '#agents': foundation['#agents'],
  },
  foundation: { '#project': types, '#framework': session, '#agent-needs': foundation['#agents'] },
  tracking: { '#verification-report': session },
  change: { '#verification': steps, '#agent-needs': foundation['#agents'], '#verification-report': session },
};
