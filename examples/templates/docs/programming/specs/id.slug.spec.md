---
# Match the file name, for example S0001.sign-in.spec.md. IDs are unique in the project.
id: "{id}"
slug: "{slug}"
# Only a person changes draft to approved. Do not write code before that.
status: draft # draft | approved | done | failed
type: "{type}" # feat | fix | refactor | test | docs | chore
related: [] # Features and other Specs, for example [F0001, S0002]. Omit if unused.
---

<!-- Write a Spec only if the agreement must leave the conversation: to validate, to delegate, or to control the work. -->
<!-- A Spec is temporary. Archive or delete it after verification. Keep it current only if the function has no Feature. -->
<!-- Write the objective and the limits, not the steps. A few sentences are sufficient. -->
<!-- Delete each section that adds nothing. A small Spec can have only a problem and one constraint. -->

# {title}

> This Spec defines {objective}.

## Problem

{problem-and-effect}

### Out of scope

- {excluded-behavior}

## Solution

<!-- Write only decisions that the agent must not change. The agent chooses the rest. -->

Follow the [Blueprint](../programming.blueprint.md#architecture).

{decision-and-reason}

## Verification

Check {scenario-ids} in the [Feature](../../product/features/). The approval of this Spec includes them.

<!-- Do not repeat the Feature here. If there is no Feature, delete the line above and write the behavior in EARS. -->
<!-- Add temporary requirements in EARS. Rules that must last go in the Feature or in the Blueprint. -->

- [ ] `R1` WHEN {event} the system SHALL {response}.
- [ ] `R2` IF {unwanted-condition} THEN the system SHALL {response}.
- [ ] `R3` The system SHALL {temporary-requirement}.

## Pending change

<!-- Only for a Spec without a Feature. Set the status to draft. After verification, move the change into the body and delete this section. -->

{change-and-reason}

- [ ] `R4` The system SHALL {new-or-changed-response}.
