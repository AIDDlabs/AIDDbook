---
# Match the file name, for example S0001.sign-in.spec.md. IDs are unique in the project.
id: "{id}"
slug: "{slug}"
# Only a person changes draft to approved. Do not write code before that.
status: draft # draft | approved | done | failed
type: "{type}" # feat | fix | refactor | test | docs | chore
related: [] # Features and other Specs, for example [F0001, S0002]. Omit if unused.
---

<!-- Spec-first: one Spec for each change. Archive or delete it after verification. -->
<!-- Spec-anchored: one Spec for each function. Keep it current. -->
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

Run the Scenarios tagged `@{id}` in the [Features](../../product/features/). They specify the behavior.

<!-- If there are Scenarios, do not repeat them here. If there are none, delete the line above and write the behavior in EARS. -->
<!-- Always write the quality constraints of this function in EARS. Constraints of the whole system are in the Blueprint. -->

- [ ] `R1` WHEN {event} the system SHALL {response}.
- [ ] `R2` IF {unwanted-condition} THEN the system SHALL {response}.
- [ ] `R3` The system SHALL {quality-constraint}.

## Pending change

<!-- Only for a living Spec. Set the status to draft. After verification, move the change into the body and delete this section. -->

{change-and-reason}

- [ ] `R4` The system SHALL {new-or-changed-response}.
