# {project-name} findings

> See what is wrong, or can be better, in {project-name}. Remove each finding after its correction passes verification, or after a decision not to correct it.

<!-- Add this file with the first finding that stays open. If you correct a finding immediately, do not write it. -->
<!-- Delete a section that has no findings. -->
<!-- Keep approximately 5 findings or fewer in each section. If there are more, correct some, or make a goal in ROADMAP. -->
<!-- The section Verification of AGENTS.md tells what comes here. Add a finding also if the change passes: a risk or a debt does not stop it. -->

## Broken

> [!CAUTION]
> The product does not do what we agreed. Correct these first.

### {observed-problem}

- **Found by:** {test-lint-or-review}
- **Expected:** {expected-behavior-and-scenario-id}
- **Cause:** {cause-if-known}

## Risk

> [!WARNING]
> It works now, but it can fail.

### {possible-failure}

- **Found by:** {test-lint-or-review}
- **Effect:** {effect}

## Debt

> [!NOTE]
> It works, but each change costs more.

- {what-makes-changes-difficult}. **Found by:** {test-lint-or-review}.
