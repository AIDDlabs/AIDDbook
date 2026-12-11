export const explainers = [
  {
    section: 'framework',
    label: 'Foundation',
    href: 'AIDD-Foundation.html',
    description: 'Set up the project context that people and agents use to work together.',
  },
  {
    section: 'catalog',
    label: 'Catalog',
    href: 'AIDD-Catalog.html',
    description: 'Find each document, see what it records, and learn when to use it.',
  },
  {
    section: 'change',
    label: 'Change',
    href: 'AIDD-Change.html',
    description: 'Choose a way to manage a change and follow it from intent to completion.',
  },
  {
    section: 'verification',
    label: 'Verification',
    href: 'AIDD-Verification.html',
    description: 'Write requirements and trace them to scenarios, checks, and evidence.',
  },
];

export const aiddlabs = {
  section: 'labs',
  label: 'AIDDlabs',
  href: 'AIDDlabs.html',
  organizationUrl: 'https://github.com/AIDDlabs',
};

export const navigation = [...explainers, aiddlabs];
