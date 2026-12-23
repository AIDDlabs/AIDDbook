# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. Choose how to reach this objective within the limits below.

## Context

- [Brief](docs/product/product.brief.md): users, scope, and what is out of scope.
- [Blueprint](docs/programming/programming.blueprint.md): architecture and constraints.
- [Playbook](docs/process/process.playbook.md): how to agree, develop, verify, and deliver a change.
- [Features](docs/product/features/): the behavior contract.
- [Specs](docs/programming/specs/): temporary agreements for changes that do not fit in a conversation.
- [Session](SESSION.txt): the state now. Read it first.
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
- If behavior changes, the Feature describes the new behavior before the code. The evidence names each Scenario ID that you checked.
- A browser check of the changed functions passes.
- The [changelog](CHANGELOG.md) describes each change that users can see.
- The pull request gives the reason and the evidence.
- `SESSION.txt` contains the work and the questions that stay open. `FINDINGS.md` contains the problems that you could not correct.
- Your report tells what changed, the evidence, and each decision that the team lead must confirm.
