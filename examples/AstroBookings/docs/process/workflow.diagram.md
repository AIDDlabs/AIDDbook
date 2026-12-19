# AstroBookings — Workflow diagram

> Compare the documents for each change path in AstroBookings.

Read the [Playbook](process.playbook.md) for the change paths.

## Change documents

```mermaid
flowchart TD
  A[New change] --> B[Spec-less]
  A --> C[Spec-first]
  A --> D[Spec-anchored]
  B --> E[No Request or Spec]
  C --> F[Write a temporary Spec]
  D --> G[Open one Request]
  G --> H[No affected Spec]
  G --> I[Create or update one or more living Specs]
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
