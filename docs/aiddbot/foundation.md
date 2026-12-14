# AIDD · Working model

> **Status: alpha.** An experimental model for AI-driven development.
> Independent of the product, technology, harness, and selected SDLC.

This document defines working principles and project artifact responsibilities.
The project Playbook selects and adapts these practices.

The home page links the four area guides and shows a suggested repository
layout. Change compares the three paths and shows how to verify the result.
Catalog lists document types and paths. The SDLC below defines procedures for
the Spec-anchored path.

Open the [published explainers](https://aiddlabs.github.io/AIDDbook/) or [run the site locally](../process.playbook.md#run-locally).

- [Foundation](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html), [Project](https://aiddlabs.github.io/AIDDbook/AIDD-Project.html), and [Workflow](https://aiddlabs.github.io/AIDDbook/AIDD-Workflow.html).
- [Change management: Spec-less · Spec-first · Spec-anchored](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html).
- [Verification in Change](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#verification) and the [document catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html).
- [Spec-anchored SDLC](SDLC-SDD.md): detailed procedures for that path.

## 1. General model

Foundation provides the decisions that guide Project. Project knowledge guides
Change, and each change can update that knowledge. Workflow helps the team
continue changes across sessions.

| Group | Question | Content |
|---|---|---|
| Foundation | What guides this project? | README and AGENTS lead to Brief, Blueprint, and Playbook. |
| Project | What do we use and change? | Living knowledge and change management. |
| Workflow | How do we work with AI? | Responsibilities, context, execution, verification, and continuity. |

```mermaid
graph TD
    Foundation[Foundation] -->|guides| Project[Project]
    Workflow[Workflow] -->|supports continuity during| Change[Change]
    Project -->|maintains| Knowledge[Knowledge]
    Project -->|provides| Automation[Automation]
    Project -->|evolves through| Change
    Knowledge -->|context| Change
    Automation -->|capabilities| Change
    Change -->|updates| Knowledge
    Change -->|updates| Automation
```

Start with README and AGENTS in Foundation. They guide readers to project decisions.
Project uses these decisions and current knowledge to guide changes. Each change can update that knowledge. Automation supports execution and verification.
Workflow provides working principles and keeps work going across sessions with shared notes and a log.
These groups do not prescribe a directory structure.

### Document catalog

The [catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#document-types) lists suggested paths from the repository root with each document's Area and Evolution. Area groups documents by purpose. Use the paths as examples. Follow the project Playbook and the selected SDLC for storage rules.

| Area | Function |
|---|---|
| Foundation | Provide the five documents necessary to start a project. README and AGENTS guide readers. Brief, Blueprint, and Playbook define the product, technology, and process. |
| Project | Describe the project across changes. Roadmap shows planned work. Changelog records product changes. |
| Change | Support an intervention. Reuse Specs and Feature files across changes to detect regressions and identify updates to code, tests, or requirements. |
| Workflow | Record activity in a log. Use session notes for the current context and the next step. |

The other documents are optional in the general model. Follow the specific requirements of the selected Playbook and SDLC.

| Evolution | How to maintain the content |
|---|---|
| Living | Update content to keep it current. |
| Cumulative | Add entries and keep earlier entries. |
| Temporary | End active use when the intervention ends. Keep the record when useful. |

The catalog lists Spec as Living. Spec-first archives the Spec at closure. Spec-anchored keeps the same Spec current across cycles.

The [frontmatter table](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#frontmatter) describes fields for Requests, Specs, and standalone verification reports. Use `related` to link a Spec or Report to other documents.
Status tracks work. Resolution records its outcome at closure. A Living Spec can have a closed cycle.

## 2. Foundation

Adapt the framework to the project: **product, technology, and process**.

### Entry points

| Artifact | Main audience | Responsibility |
|---|---|---|
| `README.md` | Humans | Introduce the project, purpose, and first steps. |
| `AGENTS.md` | Agents | State operating constraints and link relevant context and capabilities. |

Entry points guide readers to project documents. They do not duplicate them.

### Project decisions

| Document | Perspective | Question | References |
|---|---|---|---|
| `product.brief.md` | Product | What do we build, and why? | Domain models, business rules, Glossary, and Roadmap. |
| `tech.blueprint.md` | Technology | Which architecture and technology do we use? | Data models, diagrams, ADRs, and implementation rules. |
| `process.playbook.md` | Process | How do we work on this project? | Selected SDLC, quality policies, procedures, integration, and releases. |

Brief defines vision, objectives, scope, and product capabilities.
Blueprint defines the main architecture, technology, and design decisions.
Playbook selects and adapts framework practices, including continuity and automation.

Keep these documents current. Record stable project decisions in them.
Link to project resources for details.

For an example, see the [AIDDbook Blueprint](../tech.blueprint.md) for the
project's language and tools. See the [AIDDbook Playbook](../process.playbook.md)
for the procedure to verify a change.

## 3. Project

Use current Knowledge to guide each Change. Update Knowledge when the Change affects it. Use Automation to do and check the work.

| Part | Responsibility | Examples |
|---|---|---|
| Knowledge | Describe the system and working practices. | Glossary, models, rules, diagrams, ADRs, SDLC, Roadmap, and Changelog. |
| Automation | Provide reusable execution and checks. | Skills, scripts, linters, workflows, executable tests, and executable evals. |
| Change | Organize one intervention and its evidence. | Requests, issues, plans, change specs, and reports, as required by the SDLC. |

### Knowledge

Keep current system knowledge accurate. Preserve useful historical records,
such as ADRs and Changelog entries. Knowledge covers product, technology,
and process.

### Automation

Skills can apply knowledge from any Foundation perspective.
They can use scripts and other tools for deterministic operations.

Record a technical rule in the Blueprint. Use a skill to guide its application.
Use a linter to check rules that it can verify automatically.
Declarative rules belong in Knowledge.

### Change

A feature, fix, refactoring, test change, or maintenance task uses project context and resources.
The selected SDLC defines verification, closure, and which documents to use.
The [change document flow](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#change-documents)
shows the relationships when these documents are used.

A Change Request describes what needs to change, why the change is necessary, and the expected outcome.
Use Request as the short name. The Spec defines the expected behavior. Feature files
describe scenarios for Spec requirements. A report records the checks and results.

**[Explore change management →](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html)**

Spec-less · Spec-first · Spec-anchored

## 4. Workflow

| Role | Responsibility |
|---|---|
| Humans | Set direction, priorities, and authority boundaries. |
| Agents | Propose and carry out work within the agreed scope. |
| Checks | Verify results against expected behavior. |

Give agents relevant project decisions, current knowledge, and the change purpose.
Use references instead of duplicate facts.

### Continuity

| Mechanism | Purpose |
|---|---|
| Session notes | Last completed work, next actions, blockers, and open questions. |
| Log | Relevant actions, checks, results, and handovers. |

Update the session notes as work advances.
Move stable project rules to their reference documents.
Log records agent work; Changelog records product changes.

Session notes are Living. Log is Cumulative. Use the local date in the
filename (`YYYY-MM-DD.log`). Write one entry per line with the local time
(`HH:mm`), level (`INFO`, `WARN`, or `ERROR`), and message. Use one space
between fields. Add a trailing space to `INFO` and `WARN` to make the level
field five characters wide.

Example entries for `2026-12-12.log`:

```text
11:29 INFO  Foundation links verified.
11:30 WARN  Browser preview unavailable.
11:31 ERROR The site build failed.
```

Log storage and retention rules remain open.

### Execution

| Mechanism | Purpose |
|---|---|
| Skills | Guide interpretation, reasoning, and judgment. |
| Scripts | Execute defined operations with repeatable results. |

Prefer deterministic tools when a task does not require interpretation.
A skill can combine instructions, references, and scripts.
Workflow defines their use. Project Automation contains the concrete resources.

## 5. Reference documents

These artifacts belong in Knowledge. They do not add a Foundation perspective.

| Artifact | Responsibility |
|---|---|
| Glossary | Define shared terms for product, technology, and process. |
| ROADMAP | Show current and planned capabilities and product direction. |
| CHANGELOG | Record implemented changes that affect users; distinguish released and unreleased changes. |

Roadmap does not plan each intervention. Changelog does not replace Requests,
issues, reports, or the agent Log.

## 6. Change artifacts and paths

Reusable resources and intervention records have different lifecycles.
Both belong within Project.

| Dimension | Knowledge and Automation | Change artifacts |
|---|---|---|
| Purpose | Reusable context and capabilities. | Requirements, work, and evidence for an intervention. |
| Lifetime | As long as they remain useful. | Associated with a work cycle. |
| Typical evolution | Living or Cumulative for project knowledge. | Living for Specs and Feature files. Temporary for Requests and reports. |

A closed change artifact can remain as a historical record.
Classification does not prescribe storage: a change report can sit beside a living spec.
In the Spec-anchored SDLC, each cycle report is Temporary, while one physical
report file per spec accumulates records from successive cycles. Preserve the
closed cycle records when adding a later report.

### Three paths

| Path | Spec role | After implementation and verification |
|---|---|---|
| Spec-less | Implement from the agreed purpose. Check the result, adjust, and check again as needed. | Keep code and useful regression tests. |
| Spec-first | One spec describes one change. | Archive the spec as a record of the change. Keep applicable scenarios and tests. |
| Spec-anchored | Living specs describe current capabilities. One Request can affect several specs. | Keep specs aligned with code. Archive the final Request and preserve its links to affected specs. |

All paths start from a written purpose or an idea refined in chat. Choose one path to implement
and verify the change. All three paths produce verified code.

### Artifact responsibilities in SDD

| Artifact | Spec-first | Spec-anchored |
|---|---|---|
| Request or issue, when used | Change | Change |
| Spec | Define one intervention. Archive at closure. | Describe current system behavior. Update the same Spec across cycles. |
| EARS requirements, when used | In the change spec. | In the living spec. |
| Maintained behavior scenarios, when used | Knowledge | Knowledge |
| Executable tests and evals | Automation | Automation |
| Execution plans and reports | Change | Change |

In Spec-first, archive the spec at closure. Keep scenarios and tests that
still cover current behavior. In Spec-less, verify against the agreed purpose
with tests or direct checks. In Spec-anchored, retain spec identities and update
them through successive Requests. See the [Spec-anchored SDLC](SDLC-SDD.md).

### What happens at the next change?

**Spec-first.** Write a new Spec for each change. Describe the problem,
the solution, and how to verify the result. After verification, the code
is the source of truth for current behavior. The archived Spec is a
historical record. Developers do not need to read or update it.

On small and medium projects, developers can often recover the context
from the code, diagrams, models, and architecture decision records.
This reduces the work to maintain Specs. If a decision exists only in
an archived Spec, the next developer can miss it.

**If a test fails after you archive a Spec**, check the code, tests,
and current project documents. You can use the archived Spec to check
what the team expected at the time. Check later changes to see if the
team intended the new behavior. This helps you distinguish a regression
from an obsolete test.

Never reopen an archived Spec-first Spec. If a change is necessary,
write a new Spec. Keep the test if it still checks the expected behavior.
Otherwise, update or remove it.

**Spec-anchored.** For each change in behavior, update the applicable
Specs or create new ones before you change the code. The Specs describe
expected behavior. The code determines actual behavior. Verify that they
agree. If they differ, check the agreed requirements to identify which
one to correct.

The team must keep the Specs current. A code change outside this process
can make a Spec obsolete. For an internal refactoring that preserves
behavior, keep the Specs unchanged and verify the code against them.

## 7. Verification

Verification applies across the model.

Use a [verification report](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#verification-report)
to record failed or unavailable checks for a change. In a standalone report,
list available Request and Spec IDs in `related`. At closure, use the linked
Request or Spec value in `resolution`.
List failed or unavailable checks and the next actions in the report body.
One report can cover several checks.
For each failure, record the full requirement ID, feature filename, and local
scenario ID when available. Include the test run or code revision if it helps
to find the evidence. If a check
passes after a correction in the same iteration, continue with the change.
Follow the selected SDLC for any additional reporting rules.

For a Spec-less change that starts in chat, identify the change by its
purpose. In the Spec-anchored SDLC, record results by change cycle in the
shared spec report.

| Area | Responsibility |
|---|---|
| Workflow | Establish the principle: check results against expected behavior. |
| Playbook | Set project quality policies and select procedures. |
| Knowledge | Describe expected behavior through requirements and scenarios. |
| Automation | Check behavior through tests, evals, and linters. |
| Change | Record results and exceptions for an intervention. |

Each `.feature` file describes scenarios for one EARS requirement in a spec.
The selected SDLC determines whether behavior scenarios use `.feature` files,
their granularity, location, and relation to executable tests.
In the AIDD Spec-anchored variant, Gherkin supplies scenarios for generated tests;
it is not executed directly.

A Spec contains requirements. Scenarios show concrete examples of a requirement.
See [traceability in Change](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html#behavior-hierarchy) for a linked
example of spec sections, EARS requirements, and Gherkin scenarios. Inside
the spec, a criterion such as R1 has a local ID. Outside it, S0001R1 combines
the spec and requirement IDs. Scenario labels such as SC1 are local to the
feature example.

## 8. Session notes

`session.notes.txt` is lightweight working state shared by humans and agents.
It supports Workflow continuity across project work.

```text
Session notes
=============

LAST
----
- Implemented source validation.

NEXT
----
- Add ingestion tests.

BLOCK
-----
- None.

QUESTION
--------
- Should duplicate sources be rejected?
```

| Section | Content |
|---|---|
| LAST | Last completed work. |
| NEXT | Next actions. |
| BLOCK | Current blockers. |
| QUESTION | Open decisions. |

Use plain text with Setext headings. Read it at session start and update it
at session end. No frontmatter, identifiers, dates, or accumulated history are required.
It can be personal and local, or versioned for a team.

Record durable decisions and verification results in their reference artifacts.

| Product changes | Current work | Product direction |
|---|---|---|
| CHANGELOG | `session.notes.txt` | ROADMAP |

Roadmap can include current capabilities. Changelog can include unreleased changes.

## 9. Principles

- Guide each audience from its entry point.
- Adapt framework practices through Foundation decisions.
- Keep Knowledge, Automation, and Change responsibilities clear.
- Link reference information instead of duplicating it.
- Prefer deterministic automation when possible.
- Verify results in every change path.
- Keep current working state and activity records distinct.

## Open decisions

- [ ] Define artifact templates, names, storage, and detailed lifecycle conventions.
- [ ] Define Log storage, retention, and maintenance.
- [ ] Validate the model with different methodologies and harnesses.
- [x] Explain where to find current behavior after a Spec-first change.
- [x] Explain how to investigate a failed test after Spec archival.
- [ ] Define a Spec-first SDLC.

The Catalog defines document areas and evolution. The selected
Playbook and SDLC define conditional requirements and detailed procedures.
Templates, storage, and retention remain open where no convention is specified.
Session notes use the convention in section 8; the Spec-anchored SDLC defines its own identifiers,
frontmatter, filename patterns, and cycle records.
