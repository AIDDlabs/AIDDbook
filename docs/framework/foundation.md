# AIDD · Working model

> **Status: alpha.** An experimental model for AI-driven development.
> Independent of the product, technology, harness, and selected SDLC.

This document defines working principles and project artifact responsibilities.
The project Playbook selects and adapts these practices.

The four explainers provide complementary views of this model. Foundation
introduces the groups, Change compares intervention paths, Verification shows
traceability and syntax, and Catalog describes document types. The SDLC below
defines procedures for the Spec-anchored path.

Open the [published explainers](https://aiddlabs.github.io/AIDDbook/) or [run the site locally](../../README.md#run-locally).

- [Visual overview: Foundation → Project → Workflow](https://aiddlabs.github.io/AIDDbook/AIDD-Foundation.html).
- [Change management: Spec-less · Spec-first · Spec-anchored](https://aiddlabs.github.io/AIDDbook/AIDD-Change.html).
- [Requirements and verification: Spec → Feature](https://aiddlabs.github.io/AIDDbook/AIDD-Verification.html).
- [Document catalog: area, scope, and evolution](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html).
- [Spec-anchored SDLC](SDLC-SDD.md): detailed procedures for that path.

## 1. General model

**Reading order: Foundation → Project → Workflow**

The visual overview puts Project above Foundation. Foundation provides the
decisions that guide Project. Workflow sits beside them and supports continuity.

| Group | Question | Content |
|---|---|---|
| Foundation | What guides this project? | README and AGENTS lead to Brief, Blueprint, and Playbook. |
| Project | What do we use and change? | Living knowledge and change management. |
| Workflow | How do we work with AI? | Responsibilities, context, execution, verification, and continuity. |

```mermaid
graph TD
    Foundation[Foundation] -->|guides| Project[Project]
    Project -->|uses continuity practices from| Workflow[Workflow]
    Workflow -.->|guides| Foundation
    Project -->|maintains| Knowledge[Knowledge]
    Project -->|provides| Automation[Automation]
    Project -->|evolves through| Change[Change]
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

The [catalog](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html) contains two tables. The first describes
document types by function. The general model uses Foundation, Project, and Workflow
to describe how work is organized. The catalog uses Foundation, Knowledge, and
Workflow to show where to find each type.

| Area | Main function |
|---|---|
| Foundation | Provide project entry points and guiding decisions. |
| Knowledge | Describe the product, the system, and expected behavior. |
| Workflow | Support change management, verification records, and continuity. |

| Attribute | Meaning |
|---|---|
| Document | Name or filename pattern, including its extension. |
| Scope | Project serves the project across changes. Change directly supports a change. |
| Evolution | Living, Temporary, or Cumulative. |
| Purpose | Main responsibility. |
| Condition | Always required, required under a stated condition, or optional. |

The [frontmatter table](https://aiddlabs.github.io/AIDDbook/AIDD-Catalog.html#frontmatter) describes fields for Intents, Specs, and standalone verification reports.
The cards below the table explain the allowed values. Status tracks work.
Resolution records its outcome at closure. Use the fields that apply to each document. Keep document names in their titles.

| Evolution | Behavior |
|---|---|
| Living | Update content to keep it useful and current. This includes Session notes. |
| Temporary | Use for an intervention, then close; retain as history when useful. |
| Cumulative | Add records and preserve previous entries. |

Area, Scope, and Evolution apply to the file type. A subsystem diagram, an ADR
file, and a daily log have Project scope, even when some details apply to one change.
Specs and feature files have Change scope in the Knowledge area. A living Spec
can support more than one change cycle. Evolution and status describe different
properties. A living Spec can have a closed cycle.

Condition includes required and optional use. Follow the Catalog baseline:
README, Brief, Blueprint, and Playbook are always present; AGENTS is required
when agents work on the project. Apply the selected SDLC to conditional change
documents. Keep example names distinct from prescribed filename patterns.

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
| Change | Organize one intervention and its evidence. | Intents, issues, plans, change specs, and reports, as required by the SDLC. |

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
shows the relationships when these documents are used. The Intent states why
the change is needed. The Spec defines the expected behavior. Feature files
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
(`HH:mm`), level (`INFO`, `WARN`, or `ERROR`), and message. Use a space
between fields.

Example entries for `2026-12-12.log`:

```text
11:29 INFO Foundation links verified.
11:30 WARN Browser preview unavailable.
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

Roadmap does not plan each intervention. Changelog does not replace intents,
issues, reports, or the agent Log.

## 6. Change artifacts and paths

Reusable resources and intervention records have different lifecycles.
Both belong within Project.

| Dimension | Knowledge and Automation | Change artifacts |
|---|---|---|
| Purpose | Reusable context and capabilities. | Work and evidence for one intervention. |
| Lifetime | As long as they remain useful. | Associated with a work cycle. |
| Typical evolution | Living or Cumulative; retained decision records can be Temporary. | Temporary: create, execute, and close. |

A closed change artifact can remain as a historical record.
Classification does not prescribe storage: a change report can sit beside a living spec.
In the Spec-anchored SDLC, each cycle report is Temporary, while one physical
report file per spec accumulates records from successive cycles. Preserve the
closed cycle records when adding a later report.

### Three paths

| Path | Spec role | After implementation and verification |
|---|---|---|
| Spec-less | Implement from the agreed purpose. Check the result, adjust, and check again as needed. | Keep code and useful regression tests. |
| Spec-first | One spec describes one change. | Archive the spec as a record of the change. Maintain current behavior in project resources. |
| Spec-anchored | Living specs describe current capabilities. One Intent can affect several specs. | Keep specs aligned with code. Archive the final Intent and preserve its links to affected specs. |

All paths start from a written purpose or an idea refined in chat. Choose one path to implement
and verify the change. All three paths produce verified code.

### Artifact responsibilities in SDD

| Artifact | Spec-first | Spec-anchored |
|---|---|---|
| Intent or issue, when used | Change | Change |
| Spec | Change: one intervention. | Knowledge: current system behavior. |
| EARS requirements, when used | In the change spec. | In the living spec. |
| Maintained behavior scenarios, when used | Knowledge | Knowledge |
| Executable tests and evals | Automation | Automation |
| Execution plans and reports | Change | Change |

In Spec-first, archive the spec at closure. Keep scenarios and tests that
still cover current behavior. In Spec-less, verify against the agreed purpose
with tests or direct checks. In Spec-anchored, retain spec identities and update
them through successive Intents. See the [Spec-anchored SDLC](SDLC-SDD.md).

## 7. Verification

Verification applies across the model.

Use a [verification report](https://aiddlabs.github.io/AIDDbook/AIDD-Verification.html#verification-report)
to record failed or unavailable checks for a change. Put the local date and time in `timestamp`. At closure, use the linked
Intent or Spec value in `resolution`.
List failed or unavailable
checks and the next actions in the report body. One report can cover several
checks. Add `intent_id` and `spec_id` to the frontmatter when they exist.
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
See the [traceability and syntax explainer](https://aiddlabs.github.io/AIDDbook/AIDD-Verification.html) for a linked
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
- [ ] Define how Spec-first maintains current knowledge.
- [ ] Define a Spec-first SDLC, including a failed test after its spec is archived.

The Catalog defines general document conditions and evolution. The selected
Playbook and SDLC define conditional requirements and detailed procedures.
Templates, storage, and retention remain open where no convention is specified.
Session notes use the convention in section 8; the Spec-anchored SDLC defines its own identifiers,
frontmatter, filename patterns, and cycle records.
