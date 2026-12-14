# Change model for AIDD

**Design draft · 2026-12-14 · R0008**

This draft records decisions for a future revision. The current
[working model](foundation.md), [SDLC](SDLC-SDD.md), and
[Playbook](../process.playbook.md) still apply. The examples below use
fictional project IDs.

## Choose a change path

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

## Store the documents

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

### Temporary verification Report

A Request can have one Report. Its filename identifies the Request.
Use it for failed or unavailable checks, open discrepancies, and integration
problems across Specs. Identify affected items and record the next actions.

Update the Report while issues remain open. Omit it if all checks pass
and no exceptions remain. Remove it after successful verification if no
evidence needs to remain. Otherwise, archive it with the Request. Keep
accepted exceptions and useful evidence. Record permanent decisions in an
ADR and current functional limits in the applicable living Spec.

## Identify entities and links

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

## Use common Request and Spec metadata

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

Estimate impact from the expected number of affected Specs. Use `low`
for zero, `medium` for one, and `high` for two or more. Use the estimate
to plan the work, review effort, and AI model selection. Revise it if
the scope changes. The estimate can differ from the final link count.

| Status | Cycle | Meaning |
|---|---|---|
| `draft` | Open | Define the change. |
| `active` | Open | Implement or verify the change. |
| `done` | Closed | The result meets the agreed criteria. Verification passed. |
| `failed` | Closed | Work ended without the intended result. |

Only Requests and Specs have these states. Use a single status field.
Remove `resolution` from the proposed schema. Replace `closed` plus
`completed` with `done`. Omit `dropped` and `superseded`. A failed check
can leave a cycle active while the team corrects the problem.

## Trace the change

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

## Decisions still open

- Choose which IDs and slug to use in Git branch names.
- Decide how to handle a Request that exists before a Spec-first Spec.
  Decide where to keep a Report if there is no Request.
- Define how to allocate global IDs in parallel and detect missing,
  conflicting, or obsolete links. Decide how to identify the current
  cycle when only a Request declares the link.
- Define how to retain the last verified behavior after a failed living
  Spec cycle. Decide how to migrate historical states and references.
- Compare all three paths with successive CSV export changes. Review
  the draft before updating the SDLC, Catalog, Playbook, and tools.
