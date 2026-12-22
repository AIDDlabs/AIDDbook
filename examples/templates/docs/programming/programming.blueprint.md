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

[Features](../product/features/id.slug.feature) specify the behavior. List here only quality constraints, such as security, performance, and accessibility.

<!-- Use EARS. List only constraints of the whole system. Put a constraint of one function in its Spec. Keep existing IDs. -->

- `B1` The system SHALL {system-constraint}.

## Verification

Run `{test-command}`. Check that {expected-result}.

## Deployment

{deployment-procedure}
