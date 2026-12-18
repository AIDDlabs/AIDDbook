# {project-name} playbook

> Follow these steps to change, verify, and release {project-name}.

## Session start

Read [session notes](session.notes.txt). Check the working tree with `git status`.

## Change paths

- Spec-anchored: Open a Request for a change to a living Spec. Update the Spec and applicable scenarios.
- Spec-first: Write a temporary Spec for new behavior outside a living Spec.
- Spec-less: Agree on a check when the behavior stays the same.

See the [workflow](workflow.diagram.md).

Use the [Request template](requests/id.slug.request.md) to record a change.
Use the [Spec template](../programming/specs/id.slug.spec.md) to record requirements.
Use the [Feature template](../product/features/id.slug.feature) to record scenarios.
Use `related` to record the applicable document IDs. Include archived Requests when you look up an ID.

## Git workflow

Start from `{base-branch}`. Use {branch-naming-rule}.
Follow {commit-convention}. Get approval from {reviewer} before integration.

## Verification and release

1. Run `{verification-command}`.
2. Record the results in the daily log. Use the [log template](logs/YYYY-MM-DD.log).
3. Record user changes in the [changelog](../../CHANGELOG.md).
4. Follow {release-procedure}.
5. Check {release-target}. Archive closed Requests and completed temporary Specs.

## Session records

Record findings in the [issue log](../../ISSUELOG.md). Keep resolved entries.
Update the session notes before you stop.
