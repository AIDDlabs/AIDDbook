# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. Choose how to reach this objective within the limits below. Read the [board](BOARD.md) first.

## Limits

- The team lead sets the objective, the priorities, and the limits. You choose how, and give evidence.
- Use only the payment simulator. Do not enter real payment data.
- Get approval from the team lead before you merge, release, or change the database schema.
- Get approval before you go out of the scope in the Brief.
- Do not write code for a Spec in `draft`. Only the analyst changes its status to `approved`.

## Product

Passengers book seats on rocket launches, and operators manage rockets and launches.
See the [Brief](docs/product/product.brief.md).

## Programming

A static web client calls an API that keeps the booking rules, with a PostgreSQL database and a payment simulator.
See the [Blueprint](docs/programming/programming.blueprint.md).

## Process

- Follow the [Playbook](docs/process/process.playbook.md) in each change.
- Follow the [document rules](docs/process/documents.md) when you write a document.
- Read the open problems, risks, and debt in the [findings](FINDINGS.md).

### Done

- `bun test` and `vp run build` pass.
- Each Scenario that changed is checked, and the evidence names its ID.
- A browser check of the changed functions passes.
- The documents agree with the code: the Feature, the [manual](MANUAL.md), the [changelog](CHANGELOG.md), the [board](BOARD.md), and the [findings](FINDINGS.md).
- Your report tells what changed, the evidence, what you did not check, and each decision that the team lead must confirm.
