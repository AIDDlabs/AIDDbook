# AIDD · Spec-anchored SDLC

> Follow these steps for a Spec-anchored change.

Use the [working model](foundation.md#6-change-artifacts-and-paths) for
storage, metadata, IDs, and traceability. Use the project Playbook for
integration, verification, and release rules.

## 1. Open a cycle

1. Create a Request. Describe the change, its purpose, and the expected
   outcome. Estimate impact from the number of Specs that can change.
2. Identify any affected Specs. If none apply, keep the Request without Spec links. Reuse a Spec for a related extension.
   Create a Spec for a separate function. Split a Spec before a tenth
   requirement. Update current links and retain historical evidence.
3. Link one Request to all affected Specs. Use one open Request per living Spec at a
   time. Find it from the union of links declared by Requests and Specs.
   Resolve overlapping open Requests before you start work.
4. Save the verified revision before you reopen a Spec. Set the Request
   and affected Specs to draft while you define the change. Set them to
   active when you start implementation or verification.

## 2. Define and implement

Write the Spec sections in this order.

1. **Problem.** Describe the current problem and its effects.
2. **Solution.** Describe the expected behavior with one to nine EARS
   requirements. Use local IDs from R1 to R9. Record technical decisions
   in the Blueprint or an ADR when they apply across changes.
3. **Verification.** Specify how to check the requirements. Use Scenarios
   and tests where they help. Use full requirement IDs outside the Spec.

Update the Specs before you change behavior. Group Scenarios in Features
by function. Reuse each Scenario ID if its example moves. Use requirement
tags on the Scenarios that cover them. Test the changed and affected behavior.
For an internal refactoring, verify against the existing Specs.

## 3. Implementation branches

Follow the project Playbook for integration. Where the project uses the
existing Spec-anchored branch convention, use one branch per Spec and
Request pair. Use the Request type and lowercase IDs in
`<request-type>/<spec-id>-<request-id>`. For example, use
`feat/s0001-r0001`. Continue on an existing pair's branch. Create a new
pair's branch from the integration branch. Follow repository authorization
rules for commits, push, and integration.

## 4. Verify and close

Identify checks that need an interactive interface before implementation.
Use the target interface to verify links and interactions. For a skill,
run the complete workflow in the target harness. Retain the setup and
results when they help someone repeat the check. Cover failures and
applicable edge cases. Verify data preservation if work can fail midway.

1. Run the required checks and record the results. Record findings in [ISSUELOG.md](../../ISSUELOG.md). Include the ID, type,
   timestamp, and applicable references. Record verified fixes in the daily log and remove them.
2. Set the Request and verified Spec cycles to done when the agreed
   criteria pass. Append the Request ID to each affected Spec's cycle history.
3. If work ends with unmet criteria, set the Request and the affected
   unverified Spec cycles to failed. Record the failed scope and evidence.
   Restore the last verified requirements and behavior from the saved
   revision before integration. Keep the failed cycle status and Request
   link on the restored Spec. Archive a failed new Spec if no verified
   behavior exists.
4. Archive the Request. Keep retained historical Reports with their Requests. Keep each living
   Spec in place while it applies. Archive it when it ceases to apply and
   preserve its final cycle result. Describe a replacement explicitly.
5. Keep applicable Features and tests. Include archived records in
   historical lookups.
