import { requirements } from './verification-example.js';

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
  '---', 'id: S0001', 'slug: csv-export', 'status: active', '---', '',
  '# CSV export', '', '## Problem',
  'Users need CSV files for selected records and columns.', '', '## Solution',
  ...criteria, '', '## Verification', '- Check R1 with SC0001.', '- Check R2 with SC0002.'
];
highlightCode(element('spec-example'), spec.join('\n'));

function renderFeatureExample(id) {
  const scenarios = requirements[id].scenarios.flatMap(scenario => [
    '', '  @' + scenario.id + ' @S0001' + id, '  Scenario: ' + scenario.name,
    '    Given ' + scenario.given, '    When ' + scenario.when, '    Then ' + scenario.then
  ]);
  const feature = ['@F0001 @S0001', 'Feature: CSV export', ...scenarios];
  element('feature-file').textContent = 'F0001.csv-export.feature';
  highlightCode(element('feature-example'), feature.join('\n'));
}

const requirementButtons = document.querySelectorAll('[data-requirement]');
requirementButtons.forEach(button => button.onclick = () => {
  requirementButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  renderFeatureExample(button.dataset.requirement);
});
renderFeatureExample('R1');
