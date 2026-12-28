# {project-name} technical blueprint

> This blueprint tells what {project-name} is made with, what each part does, and what nobody can break.

<!-- Create this file only when the section Programming of AGENTS.md has more than 10 lines. Keep a summary and a link there. -->
<!-- Write only what an agent cannot find in the code. Versions are in the package files. -->
<!-- The start command is in the README. The release and the deployment are in the Playbook. The test command is in AGENTS.md. -->

## Tech stack

| Layer | Technology | Reason |
|---|---|---|
| {layer} | {technology} | {reason} |

## Architecture

<!-- Write here each selection between alternatives, with its reason. -->
<!-- Other documents are optional. Create one only when it is necessary, and link it here: a diagram, if several components exchange data. -->

### {component}

- Responsibility: {responsibility}
- Interface: {inputs-and-outputs}

## Requirements

The files in `docs/product/features/` specify the behavior. List here only the limits of the system, such as security, performance, and accessibility.

<!-- Use EARS. Add a limit only if it applies to many functions and an agent can break it and not know. Keep existing IDs. -->
<!-- Put a rule of one function in its Feature. Omit a limit that a tool checks. -->
<!-- If a section has more than 10 lines, move it to its own file in this folder, for example requirements.md. -->

- `B1` The system SHALL {system-constraint}.
  **Check:** {how-to-prove-it}.
