import { requirements, scenarios } from './verification-example.js';

const element = id => document.getElementById(id);
function highlightCode(code, text) {
  const tokens = /(^#{1,3} .+$)|(@?S[0-9]{4}(?:R[1-9])?|`R[1-9](?:\.[a-z0-9-]+)?`|@?(?:SC|F)[0-9]{4})|\b(Feature|Scenario|Given|When|Then|And|But|While|Where|If|WHEN|IF|THEN|SHALL)\b/gm;
  let position = 0;
  code.replaceChildren();
  for (const match of text.matchAll(tokens)) {
    code.append(document.createTextNode(text.slice(position, match.index)));
    const token = document.createElement('span');
    token.className = match[1] ? 'syntax-heading' : match[2] ? 'syntax-id' : 'syntax-word';
    token.textContent = match[0];
    code.append(token);
    position = match.index + match[0].length;
  }
  code.append(document.createTextNode(text.slice(position)));
}
const criteria = Object.entries(requirements).map(([id, requirement]) =>
  '- **' + id + '.** ' + requirement.rule);
const spec = [
  '---', 'id: S0001', 'slug: sign-in', 'status: active', '---', '',
  '# Sign-in', '', '## Problem',
  'Registered users need to sign in with valid credentials.', '', '## Solution',
  ...criteria, '', '## Verification', '- Check R1 with SC0001 and SC0002.', '- Check R2 with SC0002.'
];
highlightCode(element('spec-example'), spec.join('\n'));

const feature = element('feature-example');
highlightCode(feature, '@F0001 @S0001\nFeature: Sign-in');
for (const scenario of scenarios) {
  const block = document.createElement('span');
  block.className = 'scenario-example';
  block.dataset.coverage = scenario.requirements.join(' ');
  const tags = [scenario.id, ...scenario.requirements.map(id => 'S0001' + id)];
  highlightCode(block, [
    '  ' + tags.map(id => '@' + id).join(' '),
    '  Scenario: ' + scenario.name,
    '    Given ' + scenario.given,
    '    When ' + scenario.when,
    '    Then ' + scenario.then
  ].join('\n'));
  feature.append('\n\n', block);
}

const requirementButtons = document.querySelectorAll('[data-requirement]');
const coverageItems = document.querySelectorAll('[data-coverage]');

function highlightCoverage(id) {
  requirementButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.requirement === id)));
  coverageItems.forEach(item => {
    item.classList.toggle('is-covered', item.dataset.coverage.split(' ').includes(id));
  });
}

requirementButtons.forEach(button => button.onclick = () => highlightCoverage(button.dataset.requirement));
highlightCoverage('R1');
