# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. Choose how to reach this objective within the limits below.

## Context

Read [SESSION.txt](SESSION.txt) first. Follow the [Playbook](docs/process/process.playbook.md) in each change.

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Features](docs/product/features/): the behavior contract.
- [Specs](docs/programming/specs/): temporary agreements for changes that do not fit in a conversation.
- [Findings](FINDINGS.md): open problems, risks, and debt.

## Limits

The team lead sets the objective, the priorities, and the limits. You choose how, and give evidence. Ask when a limit applies.

- Use only the payment simulator. Do not enter real payment data.
- Get approval from the team lead before you merge, release, or change the database schema.
- Get approval before you go out of the scope in the Brief.
- Do not write code for a Spec in `draft`. Only the analyst changes its status to `approved`.
- Write all documents in English ASD-STE100 (Simplified Technical English).

## Done

- `bun test` and `vp run build` pass.
- Each Scenario that changed is checked, and the evidence names its ID.
- A browser check of the changed functions passes.
- The documents agree with the code: the Feature, the [changelog](CHANGELOG.md), the [session](SESSION.txt), and the [findings](FINDINGS.md).
- Your report tells what changed, the evidence, what you did not check, and each decision that the team lead must confirm.
