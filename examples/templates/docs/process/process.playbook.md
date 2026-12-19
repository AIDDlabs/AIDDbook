# {project-name} playbook

> Follow these steps to change, verify, and release {project-name}.

## Documents

Keep each document at 100 lines or less. Split a longer document by topic and link the parts.
The changelog and the daily logs can be longer.

## Session start

Read [session notes](session.notes.txt). Check the working tree with `git status`.

## Change paths

The user can specify one path for all changes or set conditions for each path.
Follow those instructions. See the [workflow](workflow.diagram.md) for the documents.

- Spec-less: No Request or Spec is necessary.
- Spec-first: Write a temporary Spec. Archive it after verification.
- Spec-anchored: Open one Request. Create or update living Specs only if necessary. Archive the Request at closure.

Keep applicable Features on all paths.


For Spec-anchored changes, use the [Request template](requests/id.slug.request.md).
For Spec-first and Spec-anchored changes, use the [Spec template](../programming/specs/id.slug.spec.md) to record requirements.
Use the [Feature template](../product/features/id.slug.feature) to record scenarios.
Use `related` to record the applicable document IDs. Include archived Requests when you look up an ID.

<!-- When a change needs a glossary, a design system, a diagram, or an ADR, get its template from the matching docs folder: -->
<!-- https://github.com/AIDDlabs/AIDDbook/tree/main/examples/templates/docs -->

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

Record open findings in the [issue log](../../ISSUELOG.md). Record each fix in the daily log, then remove the finding.
Update the [session notes](session.notes.txt):

- Add a next action to NEXT as soon as it is known. Do not wait for the end of the session.
- If the user gave no next action, use the first source that applies: work that this session did not complete, an open Request or finding, then the first Now item in the [roadmap](../../ROADMAP.md).
- At the end of the session, move the completed work to LAST and remove it from NEXT. Update BLOCK and QUESTION.
