---
# Match the file name, for example S0001.sign-in.spec.md. IDs are unique in the project.
id: "{id}"
slug: "{slug}"
# draft: the author defines the objective and the limits. Do not start the work.
# approved: only a person sets it. The work can start.
# done: the verification passed. Archive or delete the Spec.
# failed: the work stopped without the intended result. Write why.
status: draft # draft | approved | done | failed
type: "{type}" # feat | fix | refactor | test | docs | chore. Omit in a project without software.
related: [] # Features and other Specs, for example [F0001, S0002]. Omit if unused.
---

<!-- Write a Spec only if the change does not fit in the conversation, or if a person must approve it before the work. -->
<!-- A Spec is temporary. Archive or delete it after verification. Keep it current only if the function has no Feature. -->
<!-- Write the objective and the limits, not the steps. A few sentences are sufficient. -->
<!-- A maximum of 100 instructions. If it does not fit, divide the change. Delete each section that adds nothing. A small Spec can have only a problem and one constraint. -->

# {title}

> This Spec defines {objective}.

## Problem

{problem-and-effect}

### Out of scope

- {excluded-behavior}

## Solution

<!-- Write only decisions that the agent must not change. The agent chooses the rest. -->

Follow the [architecture](../AGENTS.md#architecture). <!-- Software -->

{decision-and-reason}

## Verification

Check {scenario-ids} in `docs/product/features/{feature-file}`. The approval of this Spec includes them.

<!-- Do not repeat the Feature here. If there is no Feature, and always in the profile Standard, delete the line above and write the behavior in EARS. -->
<!-- In a project without software, the system is the project or its result, for example: The venue SHALL have 80 seats. -->
<!-- Add temporary requirements in EARS. Rules that must last go in the Feature or in Requirements of AGENTS.md. -->
<!-- To know if a rule must last, ask: if someone breaks it in six months, is that a fault? -->

- [ ] `R1` WHEN {event} the system SHALL {response}.
- [ ] `R2` IF {unwanted-condition} THEN the system SHALL {response}.
- [ ] `R3` The system SHALL {temporary-requirement}.

## Pending change

<!-- Only for a Spec without a Feature. Set the status to draft. After verification, move the change into the body, delete this section, and set the status to done. -->

{change-and-reason}

- [ ] `R4` The system SHALL {new-or-changed-response}.
