# {project-name} workflow

> Use this diagram to select a change path for {project-name}.

## Select a change path

```mermaid
flowchart TD
  A{Does a living Spec cover the change?} -->|Yes| B[Open a Request and update the Spec]
  A -->|No| C{Will behavior change?}
  C -->|Yes| D[Write a temporary Spec]
  C -->|No| E[Agree on a check]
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
