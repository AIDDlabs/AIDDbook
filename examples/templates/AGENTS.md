# {project-name} — Agent instructions

> {project-name} must {main-objective}. Choose how to reach this objective within the limits below. Read `BOARD.md` first, if it exists.

<!-- This file is the root of the documents. It always has these four sections. docs/process/documents.md tells when a section moves to its own file. -->

## Limits

<!-- A maximum of 10 lines. This section never leaves this file. -->
<!-- Write only limits that an agent cannot find in the code. Name files, data, and actions. -->
<!-- Before you add a rule, ask: if we delete it, what fails, and who detects it? If there is no answer, do not add it. -->

- {owner} sets the objective, the priorities, and the limits. You choose how, and give evidence.
- Get approval from {owner} before you {restricted-action}.
- Get approval before you go out of the scope of the product.
- Do not change {protected-files-or-data} without approval.
- Do not write code for a Spec in `draft`. Only a person changes its status to `approved`.

## Product

<!-- More than 10 lines? Move them to docs/product/product.brief.md, from its template. Keep one line of summary and one line with the link. -->

- **Users:** {user-groups-and-tasks}
- **Problem:** {problem-and-effect}
- **Today:** {features-that-exist}
- **Out of scope:** {excluded-feature}
- See the goals and the planned features in the [Roadmap](ROADMAP.md).
- The files in `docs/product/features/` specify the behavior, if they exist.

## Programming

<!-- More than 10 lines? Move them to docs/programming/programming.blueprint.md, from its template. Keep one line of summary and one line with the link. -->
<!-- Write only what an agent cannot find in the code. Give the reason of each selection between alternatives. -->

- **{layer}:** {technology}, because {reason}.
- **{component}:** {responsibility}
- `B1` The system SHALL {system-constraint}. **Check:** {how-to-prove-it}.

## Process

- Follow the [Playbook](docs/process/process.playbook.md) in each change.
- Follow the [document rules](docs/process/documents.md) when you write a document.
- Read the open problems, risks, and debt in `FINDINGS.md`, if it exists.

### Done

- `{verification-command}` passes.
- Each Scenario that changed is checked, and the evidence names its ID.
- The documents agree with the code: the Feature, the manual, `CHANGELOG.md`, `BOARD.md`, and `FINDINGS.md`.
- Your report tells what changed, the evidence, what you did not check, and each decision that {owner} must confirm.
