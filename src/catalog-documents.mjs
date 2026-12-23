// "when" tells the condition to add an optional document, or what starts a tracking document. Foundation documents have none.
export const catalogDocuments = [
  {"directory":"","name":"README.md","area":"","scope":"Foundation","use":"Required","when":""},
  {"directory":"","name":"AGENTS.md","area":"","scope":"Foundation","use":"Required","when":""},
  {"directory":"","name":"ROADMAP.md","area":"Product","scope":"Project","use":"Required","when":"Starts with the first goal"},
  {"directory":"","name":"FINDINGS.md","area":"Process","scope":"Project","use":"Required","when":"Starts with the first open problem"},
  {"directory":"","name":"SESSION.txt","area":"Process","scope":"Project","use":"Required","when":"Starts with the first open work"},
  {"directory":"","name":"CHANGELOG.md","area":"Process","scope":"Project","use":"Required","when":"Starts with the first user change"},
  {"directory":"docs/product/","name":"product.brief.md","area":"Product","scope":"Foundation","use":"Required","when":""},
  {"directory":"docs/product/","name":"glossary.md","area":"Product","scope":"Project","use":"Optional","when":"People use a term in different ways"},
  {"directory":"docs/product/","name":"DESIGN.md","area":"Product","scope":"Project","use":"Optional","when":"There is a user interface"},
  {"directory":"docs/product/","name":"domain.diagram.md","area":"Product","scope":"Project","use":"Optional","when":"Rules connect several entities"},
  {"directory":"docs/product/features/","name":"id.slug.feature","area":"Product","scope":"Change","use":"Optional","when":"Recommended: agree on behavior and check it"},
  {"directory":"docs/programming/","name":"programming.blueprint.md","area":"Programming","scope":"Foundation","use":"Required","when":""},
  {"directory":"docs/programming/","name":"architecture.diagram.md","area":"Programming","scope":"Project","use":"Optional","when":"Several components exchange data"},
  {"directory":"docs/programming/","name":"ADR.md","area":"Programming","scope":"Project","use":"Optional","when":"A technical decision must last"},
  {"directory":"docs/programming/specs/","name":"id.slug.spec.md","area":"Programming","scope":"Change","use":"Optional","when":"The change does not fit in the conversation"},
  {"directory":"docs/process/","name":"process.playbook.md","area":"Process","scope":"Foundation","use":"Required","when":""},
];
