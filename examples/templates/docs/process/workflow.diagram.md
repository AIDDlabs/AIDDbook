# {project-name} workflow

> Compare the documents for each change path in {project-name}.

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

```mermaid
flowchart TD
  A["{implementation-step}"] --> B["{verification-step}"]
  B --> C{Did all checks pass?}
  C -->|No| A
  C -->|Yes| D["{review-step}"]
  D -->|Approved| E["{release-step}"]
  D -->|Changes required| A
```

## Close the change

{closure-checks-and-records}
