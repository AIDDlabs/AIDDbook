const details = {
readme: ['README.md — Humans', 'Project introduction, purpose, and first steps. Guides readers to the relevant documentation.'],
agents: ['AGENTS.md — Agents', 'Working rules, boundaries, and references for agents.'],
brief: ['product.brief.md — Product', 'Project vision, scope, and business needs. Links to domain models and rules.'],
blueprint: ['tech.blueprint.md — Technology', 'Architecture, technology, and structural decisions. Links to technical models and implementation rules.'],
playbook: ['process.playbook.md — Process', 'Project practices for documentation, development, verification, and releases.'],
sessionNotes: ['session.notes.txt — Resume work', 'Read the notes at session start and update them at session end.'],
log: ['YYYY-MM-DD.log — Work performed', 'Record actions, checks, and results. Write one entry per line with local time (HH:mm), level, and message.'],
knowledge: ['Living knowledge — What we know', 'Keep the glossary, models, rules, and diagrams current as the project changes.'],
change: ['Change management — How we make changes', 'Use intents, specs, feature files, and reports to describe, verify, and record changes.'],
};
const $ = id => document.getElementById(id);
function selectDocument(button) {
  const section = button.closest('[data-panel]');
  section.querySelectorAll('.node').forEach(node => node.setAttribute('aria-pressed', String(node === button)));
  const [title, description] = details[button.dataset.key];
  $(section.dataset.panel + 'Title').textContent = title;
  $(section.dataset.panel + 'Text').textContent = description;
}
document.querySelectorAll('[data-panel]').forEach(section => {
  const buttons = section.querySelectorAll('.node');
  buttons.forEach(button => button.onclick = () => selectDocument(button));
  const selected = section.querySelector('[aria-pressed="true"]') || buttons[0];
  selectDocument(selected);
});
