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

Spec-first Specs are temporary. Spec-anchored Specs are living. See the [change model](#6-change-artifacts-and-paths) for metadata and lifecycle rules.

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
Use Request as the short name. The Spec defines the expected behavior. Features group Scenarios by function. A Report records exceptions for a Request.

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

### Choose a change path

| Path | During the change | After verification |
|---|---|---|
| Spec-less | Use a Request or agree on the change in conversation. You can write Scenarios without a Spec. | Keep useful Scenarios and tests. |
| Spec-first | Write a new Spec for each change. Include Problem, Solution, and Verification. The Spec can serve as the Request. | Archive the Spec. Never reopen it. Keep applicable Scenarios and tests. |
| Spec-anchored | Use a Request to open a cycle for each affected Spec. Create or update Specs before you change behavior. | Keep the verified Specs current. Archive the Request at closure. |

In Spec-first, the code is the source of truth for current behavior.
Use tests, diagrams, models, and architecture decision records to recover
context. This reduces maintenance work, but developers can miss past decisions.
If a test fails, compare the archived evidence with later changes.
Check whether the change was intentional. Keep a valid test. Update or
remove an obsolete test. Write a new Spec if a change is necessary.

In Spec-anchored, the Spec describes expected behavior. The code determines
actual behavior. Verify that they agree. A change outside this process can
make a Spec obsolete. Check the agreed requirements before you correct a
discrepancy. An internal refactoring can leave the Specs unchanged. Verify
that the code still meets them.

Reopen the same Spec for a modification or a related extension, such as
column selection for CSV export. Create a Spec for a separate function,
such as scheduled exports. A Request can do both. Before you add a tenth
requirement, split the Spec by function. Update affected references in
Features, Scenarios, and tests. Keep historical evidence interpretable.

### Store the documents

Keep three flat directories under `changes/` at the project root.
Use `archive/` for historical documents. Do not create a directory for
each Spec or each status.

```text
changes/
├── requests/
│   ├── R0042.secure-export.request.md
│   ├── R0042.report.md
│   └── archive/
│       └── R0001.initial-export.request.md
├── specs/
│   ├── S0001.csv-export.spec.md
│   ├── S0002.authorization.spec.md
│   └── archive/
└── features/
    ├── F0001.csv-export.feature
    └── F0002.authorization.feature
```

Archive each Request and each Spec-first Spec when its cycle ends.
A completed Spec-anchored Spec stays in place while it describes current
behavior. Archive it when it ceases to apply. Keep its cycle result.
A replacement can refer to the old ID. Keep applicable Features in place
even if you archive a related Spec.

#### Temporary verification Report

A Request can have one Report. Its filename identifies the Request.
Use it for failed or unavailable checks, open discrepancies, and integration
problems across Specs. Identify affected items and record the next actions.

Update the Report while issues remain open. Omit it if all checks pass
and no exceptions remain. Remove it after successful verification if no
evidence needs to remain. Otherwise, archive it with the Request. Keep
accepted exceptions and useful evidence. Record permanent decisions in an
ADR and current functional limits in the applicable living Spec.

### Identify entities and links

Use four independent ID sequences across the project. Each EARS
requirement has a local ID. Include its Spec ID in external references.

| Entity | Example | Scope |
|---|---|---|
| Request | `R0042` | Project |
| Spec | `S0001` | Project |
| Requirement | `R1` in the Spec, `S0001R1` elsewhere | R1 to R9 within one Spec |
| Feature | `F0001` | Project |
| Scenario | `SC0001` | Project, even if it moves to another Feature |
| Test | Framework identifier | Test implementation |
| Report | `R0042.report.md` | Request |

```mermaid
erDiagram
    REQUEST }o--o{ SPEC : affects
    REQUEST ||--o| REPORT : has
    SPEC ||--|{ REQUIREMENT : defines
    FEATURE }o--o| SPEC : references
    FEATURE ||--|{ SCENARIO : contains
    SCENARIO }o--o{ REQUIREMENT : illustrates
    TEST }o--o{ REQUIREMENT : checks
    TEST }o--o{ SCENARIO : automates
```

| A | B | B per A | A per B |
|---|---|---|---|
| Request | Spec | 0..N | 0..N |
| Request | Report | 0..1 | 1 |
| Spec | Requirement | 1..9 | 1 |
| Spec | Feature | 0..N | 0..1 |
| Feature | Scenario | 1..N | 1 |
| Requirement | Scenario | 0..N | 0..N |
| Requirement | Test | 0..N | 0..N |
| Scenario | Test | 0..N | 0..N |

These ranges cover all paths. Each Spec-anchored cycle has a Request.
A Feature must reference its primary Spec if one applies. Its Scenarios
can cover requirements from other Specs, even across Requests. This does
not give the Feature a second primary Spec.

### Use common Request and Spec metadata

| YAML field | Request | Spec-first | Spec-anchored |
|---|---|---|---|
| `id` | Required | Required | Required |
| `slug` | Required | Required | Required |
| `type` | Required | Required | Optional |
| `impact` | Required | Required | Optional |
| `status` | Required | Required | Required |
| `related` | Optional | Optional | Optional |

Omit unused optional fields. In a living Spec, type and impact refer to
the current or most recent cycle. Keep the slug stable. Use the same slug
in the filename and frontmatter. Use lowercase ASCII letters, digits,
and single hyphens between groups. This makes the slug usable in Git paths.

```regex
^[a-z0-9]+(?:-[a-z0-9]+)*$
```

Example Request and living Spec frontmatter, respectively.

```yaml
---
id: R0042
slug: secure-export
type: feat
impact: high
status: active
related: [S0001, S0002]
---
```

```yaml
---
id: S0001
slug: csv-export
status: active
related: [R0001, R0042, F0001]
---
```

A Spec-first Spec can carry the change details on its own.

```yaml
---
id: S0010
slug: select-columns
type: feat
impact: medium
status: draft
---
```

| Type | Purpose |
|---|---|
| `feat` | Add or extend a function. |
| `fix` | Correct a defect. |
| `refactor` | Change the implementation and preserve behavior. |
| `test` | Add or change tests. |
| `docs` | Add or change documentation. |
| `chore` | Perform maintenance. |

Estimate the size of the change. Use `low` for a small change, `medium`
for a medium change, and `high` for a large change. In Spec-first, use
your judgment. In Spec-anchored, estimate the number of affected Specs.
Use `low` for zero, `medium` for one, and `high` for two or more.
Use the estimate to plan the work, review effort, and AI model selection.
Revise the estimate if the scope changes.

| Status | Cycle | Meaning |
|---|---|---|
| `draft` | Open | Define the change. |
| `active` | Open | Implement or verify the change. |
| `done` | Closed | The result meets the agreed criteria. Verification passed. |
| `failed` | Closed | Work ended without the intended result. |

Only Requests and Specs have these states. Use a single status field. A failed check can leave a cycle active while the team corrects the problem.

### Trace the change

Use `related` for a list of typed IDs. A declaration at either end
establishes a link. Both ends can declare it. Combine the declarations
and count each link once. Check the full ID pattern to distinguish
`S0001`, `S0001R1`, and `SC0001`. Include archives in historical lookups.

Keep Request references in cycle order when a Spec records them.
The last Request ID identifies the last recorded Request in that list.
A mixed or incomplete list cannot establish the full cycle history.
A generic link alone does not identify which document replaced another.

Use one Gherkin Feature per file. Group Scenarios by function. Give the
Feature one ID tag and each Scenario one ID tag. Put the primary Spec tag
on the Feature when applicable. Put coverage tags on individual Scenarios.

```gherkin
@F0001 @S0001
Feature: CSV export

  @SC0001 @S0001R1 @S0001R2
  Scenario: Export filtered records
    Given a filter selects 20 of 100 records
    When I export the records
    Then the CSV file contains exactly the 20 selected records

  @SC0002 @S0001R3 @S0002R3
  Scenario: Deny an unauthorized export
    Given I do not have permission to export records
    When I request a CSV export
    Then the system denies access
    And I receive no CSV file
```

In Spec-less, keep the Feature and Scenario IDs. Omit Spec and requirement
tags when there is no corresponding document. A Scenario inherits Feature
tags. For full coverage of S0002, also find its requirement tags across
all Features. A filter for `@S0002` alone misses SC0002.

Describe observable behavior independently of the verification tool.
A person or an agent can follow a Scenario in a browser. A test can
automate it. Reference the Scenario ID in the implementation so that
tools can select it when the runner supports ID filters. A test can
also check a requirement directly. Use its full ID. Internal tests can
have neither link. Keep Scenario definition, automation, and evidence
of a successful run separate.

### Resolve cycle ownership

If a Spec-first change already has a Request, link it to the Spec and close
both at the end of the change. Create a Request if you need a Report.
Otherwise, keep verification evidence with the Spec or test run.

Allocate IDs from the next free number, including archives. Check for
collisions at integration. Renumber the new entity and its references if
another change took the ID first.

## 7. Verification

Verify each change against its agreed outcome. A person or an agent can
follow a Scenario and record what they observe. Automated tests can use
Scenario IDs, requirement IDs, or both. Compare the observed result with
the expected result before you close a cycle.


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

- Define Log storage and retention.
- Validate the model with different methodologies and harnesses.
- Define a complete Spec-first procedure if a project needs one.
