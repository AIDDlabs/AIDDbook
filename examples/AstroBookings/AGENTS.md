# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. Choose how to reach this objective within the limits below.

## Context

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Playbook](docs/process/process.playbook.md): when to write a Spec, Git workflow, and release.
- [Features](docs/product/features/): the behavior contract.
- [Specs](docs/programming/specs/): temporary agreements for changes that do not fit in a conversation.
- [Session notes](docs/process/session.notes.txt): open work. Read them first.

## Limits

- Use only the payment simulator. Do not enter real payment data.
- Get approval from the team lead before you merge, release, or change the database schema.
- Get approval before you go out of the scope in the Brief.
- Do not write code for a Spec in `draft`. Only the analyst changes its status to `approved`.
- Write all documents in English ASD-STE100 (Simplified Technical English).

## Done

- `bun test` and `vp run build` pass.
- If behavior changes, the Feature describes the new behavior before the code. The evidence names each Scenario ID that you checked.
- A browser check of the changed functions passes.
- The [changelog](CHANGELOG.md) describes each change that users can see.
- The pull request gives the reason and the evidence.
- The session notes contain all work, questions, and problems that stay open.
- Your report tells what changed, the evidence, and each decision that the team lead must confirm.
