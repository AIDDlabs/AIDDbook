const requirements = {
  R1: { slug: 'grant-access', title: 'Grant access', rule: 'WHEN a user submits valid credentials, the access service SHALL grant access.', scenarios: [
    { name: 'Correct password', given: 'a registered user with a valid password', when: 'the user submits those credentials', then: 'access is granted' }
  ] },
  R2: { slug: 'deny-access', title: 'Deny access', rule: 'IF a user submits invalid credentials, THEN the access service SHALL deny access.', scenarios: [
    { name: 'Wrong password', given: 'a registered user', when: 'the user submits an incorrect password', then: 'access is denied' },
    { name: 'Unknown user', given: 'an email with no registered account', when: 'credentials are submitted for that email', then: 'access is denied' }
  ] }
};
const state = { requirement: 'R1', scenario: 0 };
const element = id => document.getElementById(id);
const fullId = () => 'S0001' + state.requirement;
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
function renderFeatureExample(requirement) {
  const scenarios = requirement.scenarios.flatMap((scenario, index) => [
    '', '  Scenario: ' + scenarioId(index) + ' · ' + scenario.name, '    Given ' + scenario.given,
    '    When ' + scenario.when, '    Then ' + scenario.then
  ]);
  const feature = [
    '@S0001 @' + fullId(), 'Feature: ' + fullId() + ' - ' + requirement.title,
    '  ' + requirement.rule, ...scenarios
  ];
  element('feature-file').textContent = element('trace-feature').textContent;
  highlightCode(element('feature-example'), feature.join('\n'));
}
function renderScenarios() {
  const buttons = requirements[state.requirement].scenarios.map((scenario, index) => {
    const button = document.createElement('button');
    const id = document.createElement('code');
    id.textContent = scenarioId(index);
    button.append(id, scenario.name);
    button.setAttribute('aria-pressed', String(index === state.scenario));
    button.onclick = () => {
      state.scenario = index;
      updateScenarioSelection();
    };
    return button;
  });
  element('scenarios').replaceChildren(...buttons);
}
function updateScenarioSelection() {
  element('scenarios').querySelectorAll('button').forEach((button, index) => button.setAttribute('aria-pressed', String(index === state.scenario)));
  const requirement = requirements[state.requirement];
  const scenario = requirement.scenarios[state.scenario];
  highlightCode(element('trace-rule'), requirement.rule);
  element('trace-feature').textContent = fullId() + '.' + requirement.slug + '.feature';
  highlightCode(element('trace-steps'), ['Given ' + scenario.given, 'When ' + scenario.when, 'Then ' + scenario.then].join('\n'));
  element('scenario-id').textContent = scenarioId(state.scenario);
  element('scenario-label').textContent = scenario.name;
  renderFeatureExample(requirement);
}
function selectRequirement(button) {
  state.requirement = button.dataset.requirement;
  state.scenario = 0;
  document.querySelectorAll('[data-requirement]').forEach(node => node.setAttribute('aria-pressed', String(node === button)));
  element('local-id').textContent = state.requirement;
  element('full-id').textContent = fullId();
  renderScenarios();
  updateScenarioSelection();
}
document.querySelectorAll('[data-requirement]').forEach(button => button.onclick = () => selectRequirement(button));
renderSpecExample();
renderScenarios();
updateScenarioSelection();
