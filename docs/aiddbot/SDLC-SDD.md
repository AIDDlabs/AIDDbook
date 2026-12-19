# AIDD · Spec-anchored SDLC

> Change behavior so that the living Specs always describe what the code does.

The [change model](change-model.md) defines storage, metadata, IDs, and links.
The project Playbook defines branches, integration, and release.

## 1. Open a cycle

Create a Request with the change, its reason, and the expected outcome.
Its impact comes from the number of Specs that can change: `low` for none, `medium` for one, `high` for more.

Link the Request to each affected Spec. Reuse a Spec for a related extension. Create one for a separate function.
Split a Spec before its tenth Scenario or its tenth requirement, because large Specs are hard to verify and to load as context.
A living Spec has at most one open Request, so that two changes do not edit the same contract.

Save the verified revision of each Spec before you change it. You need it if the cycle fails.
Use `draft` while you define the change and `active` while you implement and verify it.

## 2. Define, then implement

Update the Specs and their Scenarios before the code, because they are the agreement that the code must meet.
Write Problem, Solution, and Verification. Specify behavior as Scenarios. State quality constraints as EARS requirements `R1` to `R9`, or in the Blueprint if they apply to the whole system.
A chore that changes no behavior and no constraint changes no Spec.
Record the decisions of the change in the Request while it is `draft`. Put decisions that apply across changes in the Blueprint or an ADR.
Tag each Scenario with the Specs that it covers. Add tests where they help.

## 3. Verify and close

Verify through the real interface, with the failures and edge cases that matter. Keep the evidence when someone must repeat the check.
Record problems in [ISSUELOG.md](../../ISSUELOG.md) until their fixes pass.

- **Pass:** Set the Request and the Specs to `done`. Append the Request ID to each Spec's cycle history.
- **Fail:** Set them to `failed` and record the evidence. Restore the saved revision of each Spec and its behavior before integration.
  Keep the `failed` status and the Request link on the restored Spec, so that its history stays complete.
  Archive a new Spec that has no verified behavior.

Archive the Request with its Reports. Keep living Specs, Features, and tests while they apply.
Archive a Spec when it stops applying, and name its replacement.
