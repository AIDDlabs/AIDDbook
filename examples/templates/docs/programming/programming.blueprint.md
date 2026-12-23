# {project-name} technical blueprint

> This blueprint tells what {project-name} is made with, what each part does, and what nobody can break.

<!-- Write only what an agent cannot find in the code. Versions are in the package files. -->
<!-- The start command is in the README. The release and the deployment are in the Playbook. The test command is in AGENTS.md. -->

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| {layer} | {technology} | {reason} |

## Architecture

<!-- If the project has other technical documents, such as a diagram or a record of decisions, link them here. -->
<!-- If there is no record of decisions, write here each selection between alternatives, with its reason. -->

### {component}

- Responsibility: {responsibility}
- Interface: {inputs-and-outputs}

## Requirements

The files in `docs/product/features/` specify the behavior. List here only the limits of the system, such as security, performance, and accessibility.

<!-- Use EARS. Add a limit only if it applies to many functions and an agent can break it and not know. Keep existing IDs. -->
<!-- Put a rule of one function in its Feature. Omit a limit that a tool checks. -->
<!-- If there are more than 10, move them to constraints.md in this folder and link it here. -->

- `B1` The system SHALL {system-constraint}.
  **Check:** {how-to-prove-it}.
