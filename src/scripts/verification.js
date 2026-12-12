import { requirements } from './verification-example.js';

const element = id => document.getElementById(id);
const scenarioId = index => 'SC' + (index + 1);
function highlightCode(code, text) {
  const tokens = /(^#{1,3} .+$)|(@?S[0-9]{4}(?:R[1-9])?|`R[1-9](?:\.[a-z0-9-]+)?`|\bSC[1-9][0-9]*\b)|\b(Feature|Scenario|Given|When|Then|And|But|While|Where|If|WHEN|IF|THEN|SHALL)\b/gm;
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
function renderSpecExample() {
  const tick = String.fromCharCode(96);
  const criteria = Object.entries(requirements).map(([id, value]) =>
    '- [ ] ' + tick + id + '.' + value.slug + tick + ' ' + value.rule);
  const spec = [
    '# S0001 · User access', '', '## Problem',
    'Users need access with valid credentials.',
    'Invalid credentials must not grant access.', '', '## Solution',
    '### 1. Check credentials',
    '- Check the submitted account and password.',
    '- Grant or deny access from that result.', '', '## Verification', ...criteria
  ];
  highlightCode(element('spec-example'), spec.join('\n'));
}
function renderFeatureExample(id) {
  const requirement = requirements[id];
  const fullId = 'S0001' + id;
  const scenarios = requirement.scenarios.flatMap((scenario, index) => [
    '', '  Scenario: ' + scenarioId(index) + ' · ' + scenario.name, '    Given ' + scenario.given,
    '    When ' + scenario.when, '    Then ' + scenario.then
  ]);
  const feature = [
    '@S0001 @' + fullId, 'Feature: ' + fullId + ' - ' + requirement.title,
    '  ' + requirement.rule, ...scenarios
  ];
  element('feature-file').textContent = fullId + '.' + requirement.slug + '.feature';
  highlightCode(element('feature-example'), feature.join('\n'));
}
const requirementButtons = document.querySelectorAll('[data-requirement]');
requirementButtons.forEach(button => button.onclick = () => {
  requirementButtons.forEach(option => option.setAttribute('aria-pressed', String(option === button)));
  renderFeatureExample(button.dataset.requirement);
});
renderSpecExample();
renderFeatureExample('R1');
