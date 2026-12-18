# {project-name} architecture

## System components

```mermaid
flowchart LR
  A["{client}"] -->|"{protocol}"| B["{service}"]
  B -->|"{data-operation}"| C[("{data-store}")]
```

## {operation-name}

1. {input-step}
2. {processing-step}
3. {output-step}
