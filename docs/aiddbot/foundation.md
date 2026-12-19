# AIDD · Working model

> Give humans and agents the same project context, so that agents can work within agreed limits and the next session can continue.

**Status: alpha.** The model is independent of the product, technology, harness, and SDLC. Each project adapts it in its Playbook.

- [Change model](change-model.md): change paths, storage, IDs, metadata, and tracing.
- [Spec-anchored SDLC](SDLC-SDD.md): the cycle for living Specs.
- [Templates](../../examples/templates/): the format of each document. Their comments guide the agent.
- [Public guide](https://aiddlabs.github.io/AIDDbook/): explanations and examples for humans.

## Model

| Group | Question | Content |
|---|---|---|
| Foundation | What guides this project? | README and AGENTS lead to the Brief, Blueprint, and Playbook. |
| Project | What do we use and change? | Knowledge, Automation, and Change. |
| Workflow | How do we work with AI? | Roles, context, execution, verification, and continuity. |

Foundation guides the Project. Knowledge gives context to each Change, and each Change can update Knowledge.
Workflow keeps the work going across sessions. The groups do not prescribe folders. The [Catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#document-types) suggests a path for each document.

| Scope | Function |
|---|---|
| Foundation | Give entry points and define the product, technology, and process. |
| Project | Keep knowledge and records across changes. |
| Change | Describe one change and its expected behavior. |

| Evolution | Maintenance |
|---|---|
| Living | Keep it current. |
| Cumulative | Add entries. Keep earlier entries. |
| Temporary | End active use when the change ends. Keep the record if it is useful. |

## Foundation

| Document | Audience or perspective | Question |
|---|---|---|
| `README.md` | Humans | What is the project, and how do I start? |
| `AGENTS.md` | Agents | Which limits apply, and where is the context? |
| `product.brief.md` | Product | What do we build, and why? |
| `programming.blueprint.md` | Technology | Which architecture and technology do we use? |
| `process.playbook.md` | Process | How do we change, verify, and release? |

Entry points lead to the other documents and do not repeat them, because copies drift apart. Keep stable decisions in the three foundation documents.
Write each foundation document in 10 to 100 ASD-STE100 sentences. Show the essentials first, and link to the details (progressive disclosure).
Link in both directions: each foundation document links down to its details, and each detail links back up.

## Project

| Part | Responsibility | Examples |
|---|---|---|
| Knowledge | Describe the system and the practices. | Glossary, models, rules, diagrams, ADRs, Roadmap, and Changelog. |
| Automation | Give repeatable execution and checks. | Skills, scripts, linters, workflows, tests, and evals. |
| Change | Organize one intervention and its evidence. | Requests, Specs, Features, and findings. |

- Keep current knowledge accurate. Keep useful history, such as ADRs and Changelog entries.
- Write a rule in Knowledge. Use a skill to apply it, and a linter to check it when possible.
- Prefer a script when a task needs no interpretation, because its result is repeatable.
- The Roadmap shows direction, not each change. The Changelog records changes for users, not agent work.

## Workflow

| Role | Responsibility |
|---|---|
| Humans | Set direction, priorities, and authority limits. |
| Agents | Propose and do work within the agreed scope. |
| Checks | Verify results against the expected behavior. |

Give agents the relevant decisions, the current knowledge, and the purpose of the change. Link facts instead of copying them.
Verify each change against its agreed outcome on every path, before you close it. A person or an agent can follow a Scenario, and tests can automate it.

### Continuity

| Record | Purpose | Evolution |
|---|---|---|
| [Session notes](../../examples/templates/docs/process/session.notes.txt) | Next actions, blockers, last work, and open questions. | Living |
| [Daily log](../../examples/templates/docs/process/logs/YYYY-MM-DD.log) | Actions, checks, results, and handovers. | Cumulative |
| [Issue log](../../examples/templates/ISSUELOG.md) | Open findings. | Living |

- Write NEXT as soon as it is known, because a session can stop at any time. Update the other sections before you stop.
- Session notes need no IDs, dates, or history. They can be personal or shared.
- Log entries use local time and `INFO`, `WARN`, or `ERROR`. The file name uses the local date.
- Move stable rules and verified results to their reference documents.

## Principles

- Guide each audience from its entry point.
- Adapt the framework through Foundation decisions.
- Keep Knowledge, Automation, and Change responsibilities clear.
- Link information instead of copying it.
- Prefer deterministic automation.
- Verify results on every change path.
- Keep current state (session notes) apart from activity records (logs).

## Open decisions

- Define log storage and retention.
- Validate the model with different methods and harnesses.
- Define a complete Spec-first procedure if a project needs one.
