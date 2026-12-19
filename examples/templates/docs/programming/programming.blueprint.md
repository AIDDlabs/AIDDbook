# {project-name} technical blueprint

> This blueprint describes the technology and the main components of {project-name}.

## Tech stack

| Layer | Technology | Version | Reason |
|---|---|---|---|
| {layer} | {technology} | {version} | {reason} |

## Architecture

See the [architecture diagram](architecture.diagram.md) and [decisions](ADR.md).
See the [domain diagram](../product/domain.diagram.md) for business rules and data integrity.

### {component}

- Responsibility: {responsibility}
- Interface: {inputs-and-outputs}

## Local development

- Start the system with `{start-command}`.
- Build the project with `{build-command}`.

## Requirements

Use the [Spec template](specs/id.slug.spec.md) to define each function and its quality constraints. Features specify the behavior.

<!-- List only quality constraints that apply to the whole system, in EARS. Keep existing IDs. -->

- `B1` The system SHALL {system-constraint}.

## Verification

Run `{test-command}`. Check that {expected-result}.

## Deployment

{deployment-procedure}
