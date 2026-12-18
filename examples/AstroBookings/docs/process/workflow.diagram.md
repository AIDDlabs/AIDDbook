# AstroBookings — Workflow diagram

> Use this diagram to select a change path for AstroBookings.

## Select a change path

```mermaid
flowchart TD
  A{Does a living Spec cover the change?}
  A -->|Yes| B[Spec-anchored]
  B --> C[Open a Request and update the Spec]
  A -->|No| D{Will the behavior change?}
  D -->|Yes| E[Spec-first]
  E --> F[Write a temporary Spec]
  D -->|No| G[Spec-less]
  G --> H[Agree on a check]
```

## Implement and verify

All three paths use the same checks before integration.

```mermaid
flowchart TD
  A[Create a branch] --> B[Make the change]
  B --> C[Run the checks]
  C --> D{Did all checks pass?}
  D -->|No| E[Log the failure]
  E --> B
  D -->|Yes| F[Open a pull request]
  F --> G{Approved?}
  G -->|No| B
  G -->|Yes| H[Merge and release]
```

## Close the change

Archive closed Requests and completed temporary Specs.
Keep living Specs and applicable Features in place.
Update `session.notes.txt`.
