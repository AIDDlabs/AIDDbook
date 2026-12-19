# {product-name} domain

> This diagram shows how the parts of {product-name} relate to each other and which rules keep the data valid.

Read the [Brief](product.brief.md) for the product context.

## {business-process}

{relationship-description}

```mermaid
erDiagram
  %% Replace the entity names and adjust the cardinality.
  PARENT ||--o{ CHILD : "{relationship}"
```

## Business rules

### {rule-name}

{business-rule}

## Data integrity

### {constraint}

{enforcement-and-failure-handling}
