# AIDDbook — Agent instructions

> AIDDbook must give people and agents a clear proposal of project content. Choose how to reach this objective within the limits below.

## Context

Read [SESSION.txt](SESSION.txt) first. Follow the [Playbook](docs/process/process.playbook.md) in each change.

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Features](docs/product/features/): the behavior contract.

## Limits

The project owner sets the objective, the priorities, and the limits. You choose how, and give evidence. Ask when a limit applies.

- Get approval from the project owner before you commit, push, or publish.
- Get approval before you change the [Roadmap](ROADMAP.md) or go out of the scope in the Brief.
- Do not impose technology on the users of the templates. Templates contain no scripts and no skills.
- Do not write code for a Spec in `draft`. Only the owner changes its status to `approved`.
- Do not rewrite the archives. They are history. Correct only their links.
- Write all project documents in ASD-STE100 (Simplified Technical English).

## Done

- `bun run check` passes.
- Each Scenario that changed is checked, and the evidence names its ID.
- A browser check of each affected page passes on desktop and at 375 px, in both themes.
- The templates, AstroBookings, the documents of this project, and the site agree. The [changelog](CHANGELOG.md) and the [session](SESSION.txt) are current.
- Your report tells what changed, the evidence, what you did not check, and each decision that the owner must confirm.
