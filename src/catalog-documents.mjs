// "when" tells the condition to add an optional document. Required documents have no condition.
export const catalogDocuments = [
  {"directory":"","name":"README.md","areas":[],"scope":"Foundation","use":"Required","when":""},
  {"directory":"","name":"AGENTS.md","areas":[],"scope":"Foundation","use":"Required","when":""},
  {"directory":"","name":"ROADMAP.md","areas":["Product"],"scope":"Project","use":"Optional","when":"Goals compete for priority"},
  {"directory":"","name":"CHANGELOG.md","areas":["Process"],"scope":"Project","use":"Required","when":""},
  {"directory":"docs/product/","name":"product.brief.md","areas":["Product"],"scope":"Foundation","use":"Required","when":""},
  {"directory":"docs/product/","name":"glossary.md","areas":["Product"],"scope":"Project","use":"Optional","when":"People use a term in different ways"},
  {"directory":"docs/product/","name":"DESIGN.md","areas":["Product"],"scope":"Project","use":"Optional","when":"There is a user interface"},
  {"directory":"docs/product/","name":"domain.diagram.md","areas":["Product"],"scope":"Project","use":"Optional","when":"Rules connect several entities"},
  {"directory":"docs/product/features/","name":"id.slug.feature","areas":["Product"],"scope":"Change","use":"Required","when":""},
  {"directory":"docs/programming/","name":"programming.blueprint.md","areas":["Programming"],"scope":"Foundation","use":"Required","when":""},
  {"directory":"docs/programming/","name":"architecture.diagram.md","areas":["Programming"],"scope":"Project","use":"Optional","when":"Several components exchange data"},
  {"directory":"docs/programming/","name":"ADR.md","areas":["Programming"],"scope":"Project","use":"Optional","when":"A technical decision must last"},
  {"directory":"docs/programming/specs/","name":"id.slug.spec.md","areas":["Product","Programming"],"scope":"Change","use":"Optional","when":"A person approves before the code"},
  {"directory":"docs/process/","name":"process.playbook.md","areas":["Process"],"scope":"Foundation","use":"Required","when":""},
  {"directory":"docs/process/","name":"session.notes.txt","areas":["Process"],"scope":"Project","use":"Required","when":""},
];
