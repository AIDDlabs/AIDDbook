# AIDD · Change model

> Make each change traceable from its reason to its verified behavior, on every change path.

The [working model](foundation.md) defines the project areas. The [Spec-anchored SDLC](SDLC-SDD.md) defines the cycle for that path.
The templates define the formats: [Request](../../examples/templates/docs/process/requests/id.slug.request.md),
[Spec](../../examples/templates/docs/programming/specs/id.slug.spec.md), [Feature](../../examples/templates/docs/product/features/id.slug.feature),
and [issue log](../../examples/templates/ISSUELOG.md).

## Change paths

The user selects a path for all changes or sets conditions for each path.

| Path | During the change | After verification |
|---|---|---|
| Spec-less | Agree on the change. Use a Feature if it helps to verify behavior. | Keep useful Scenarios and tests. |
| Spec-first | Write a new Spec for the change. | Archive the Spec. Never reopen it. Keep applicable Scenarios and tests. |
| Spec-anchored | Open one Request for zero or more Specs. Update the Specs before the code. | Keep the verified Specs current. Archive the Request. |

- Spec-first costs less to maintain, but the code is the only source of current behavior. Past decisions are in archived Specs, tests, diagrams, and ADRs.
  When a test fails, check in that evidence whether the change was intentional before you change the test.
- Spec-anchored keeps the agreed behavior in living Specs. The code can drift from them, so verify that they agree.
  An internal refactoring leaves the Specs unchanged, but the code must still meet them.
- Reopen a Spec for a modification or a related extension. Create a Spec for a separate function.
  Split a Spec by function before its tenth requirement, because large Specs are hard to verify.

## Storage

Keep Requests in `docs/process/requests/`, Specs in `docs/programming/specs/`, and Features in `docs/product/features/`.
Each collection is flat, with an `archive/` folder. Flat folders make IDs and links easy to find.

- Use Requests only in Spec-anchored. On other paths, keep the evidence with the Spec, the test run, or the daily log.
- Archive a Request with its Reports, and a Spec-first Spec, when the cycle ends.
- A living Spec stays in place while it describes current behavior. When it stops applying, archive it with its last cycle result.
- Keep Features while they apply, also when their Spec is archived.
- Keep one `ISSUELOG.md` at the project root for findings from all paths. It lists only open findings, so that readers see the current problems.
  Record each verified fix in the daily log before you remove the finding.

## IDs and links

| Entity | Example | Unique in |
|---|---|---|
| Request | `R0042` | Project |
| Spec | `S0001` | Project |
| Requirement | `R1` in its Spec, `S0001R1` elsewhere | One Spec, `R1` to `R9` |
| Feature | `F0001` | Project |
| Scenario | `SC0001` | Project, also when it moves to another Feature |
| Finding | `I0001` | Project |

Take the next free number, archives included. If another change takes the same ID first, renumber yours and its references.
Use the full ID pattern, because `S0001`, `S0001R1`, and `SC0001` start the same way.

```mermaid
erDiagram
    REQUEST }o--o{ SPEC : affects
    SPEC ||--|{ REQUIREMENT : defines
    FEATURE }o--o| SPEC : "primary Spec"
    FEATURE ||--|{ SCENARIO : contains
    SCENARIO }o--o{ REQUIREMENT : illustrates
    TEST }o--o{ REQUIREMENT : checks
    TEST }o--o{ SCENARIO : automates
```

A Feature has at most one primary Spec. Its Scenarios can cover requirements of other Specs.

## Metadata

- `related` lists typed IDs. A link declared at either end counts once. Include archives in historical lookups.
- A living Spec lists its Requests in cycle order, so that the last ID is the last cycle.
- The slug is stable and matches the file name. Use `^[a-z0-9]+(?:-[a-z0-9]+)*$`, so that it is safe in Git paths.
- `impact` helps to plan the work, the review, and the model selection. Revise it if the scope changes.
  In a living Spec, `type` and `impact` describe the last cycle.
- Only Requests and Specs have a `status`: `draft` while you define the change, `active` while you implement and verify it,
  `done` when verification passes, and `failed` when the work ends without the intended result.
  A failed check can leave a cycle `active` while the team corrects it.

## Scenarios and tests

- Use one Feature per file and group its Scenarios by function. A Scenario inherits the Feature tags.
- To find all coverage of a Spec, search its requirement tags in all Features. A search for `@S0002` alone misses Scenarios in other Features.
- In Spec-less, omit Spec and requirement tags that have no document.
- Describe observable behavior, independent of the tool. A person, an agent, or a test can run a Scenario.
- Put the Scenario ID or the full requirement ID in a test, so that runners can select it.
- Keep the Scenario, its automation, and the evidence of a run separate.
