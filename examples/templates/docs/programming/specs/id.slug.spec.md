---
# Match the file name, for example S0001.sign-in.spec.md. IDs are unique in the project.
id: "{id}"
slug: "{slug}"
# Only a person changes draft to approved. Do not write code before that.
status: draft # draft | approved | done | failed
type: "{type}" # feat | fix | refactor | test | docs | chore
impact: "{impact}" # low | medium | high
related: [] # Features and other Specs, for example [F0001, S0002]. Omit if unused.
---

<!-- Write the objective and the limits, not the steps. A few sentences are sufficient. -->
<!-- Delete each section that adds nothing. A small Spec can have only a problem and one constraint. -->

# {title}

> This Spec defines {objective}.

## Problem

{problem-and-effect}

### Business rules

- {business-rule}

### Out of scope

- {excluded-behavior}

## Solution

<!-- Write only decisions that the agent must not change. The agent chooses the rest. -->

Follow the [Blueprint](../programming.blueprint.md#architecture).

{decision-and-reason}

## Verification

Run the Scenarios tagged `@{id}` in the [Features](../../product/features/). They specify the behavior. Do not repeat them here.

<!-- Use EARS only for quality constraints of this function. Constraints of the whole system are in the Blueprint. -->

- [ ] `R1` The system SHALL {quality-constraint}.
- [ ] `R2` IF {unwanted-condition} THEN the system SHALL {response}.
