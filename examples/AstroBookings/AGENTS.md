# AstroBookings — Agent instructions

> AstroBookings must let passengers book a seat without help from an operator. Choose how to reach this objective within the limits below. Read the [board](BOARD.md) first.

- The team lead sets the objective, the priorities, and the limits. You choose how, and give evidence.
- Use only the payment simulator. Do not enter real payment data.
- Get approval from the team lead before you merge, release, or change the database schema.
- Get approval before you go out of the scope of the product.
- Do not write code for a Spec in `draft`. Only the analyst changes its status to `approved`.

## Product

### Users

- **Passengers:** compare launches, and book seats.
- **Operators:** manage rockets and launches.
- **Problem:** a passenger can pay for a seat before operators know if enough people will book the flight.
- **Intent:** passengers always know the status of their launch, and lose no money if it does not go ahead.

### Features

- [Sign in](docs/product/features/F0001.sign-in.feature)
- [Show launches in cards](docs/product/features/F0002.launch-card.feature)
- Accept bookings while seats are available
- Register rockets and set their seat capacity
- Schedule launches and set the fare and minimum occupancy
- Suspend launches if too few passengers book
- Cancel launches for technical reasons
- [Refund passengers](docs/product/features/F0003.refund.feature) after a launch is suspended or canceled
- **Out of scope:** process real payments, and control rockets during flight.
- The goals and the planned features are in the [Roadmap](ROADMAP.md).

### Domain

- **Rocket:** it sets the seat capacity of each launch.
- **Available seats:** the capacity minus the booked seats.

## Programming

### Stack

- **Web client:** Astro, run with Vite+, because static pages load fast and need no server.
- **API:** Hono on Bun, because the HTTP routes are small and use JSON.
- **Database:** PostgreSQL, because transactions protect the seat count.
- **Payments:** a simulator, because it tests payments and refunds without real money.

### Architecture

- **Web client:** shows launches, and sends bookings to the booking API.
- **Booking API:** uses JSON, the database, and the payment simulator.
- **Payment simulator:** stores the gateway reference with each payment, and uses the payment ID as the refund key.
- **Decision:** keep the booking rules in the API, because all clients must use the same rules.
- **Decision:** lock the launch row, check the capacity, and save the booking in one transaction, because two passengers can ask for the last seat.

### Requirements

- `B1` IF two booking requests for the last seat of a launch arrive at the same time, THEN the API SHALL accept only one of them. **Check:** submit two requests at the same time.
- `B2` IF a client repeats a refund request for a payment, THEN the payment simulator SHALL record only one refund. **Check:** repeat a request, and read the records of the simulator.
- `B3` The API SHALL store only a hash of each password. **Check:** read the stored accounts.
- `B4` The API SHALL NOT write a password to a log or a response. **Check:** sign in with a known password, and search for it in the logs and the response.
- `B5` The web client SHALL show the launch status as text, and not only with a color. **Check:** read the card of a suspended launch.

## Process

### Lifecycle

- **Agree** before the code.
  - Does the change fit in the conversation? Continue without a Spec. Propose the answer in one sentence, and continue.
  - If it does not fit, write a [Spec](docs/programming/specs/S0010.show-sold-out.spec.md), to validate the change before the code, to delegate it, or to control its parts.
  - Stop only if you think that the analyst must approve the change before the code.
  - If the behavior changes, change its [Feature](docs/product/features/) first. If a Scenario contradicts the change, tell the team lead.
- **Develop** in the branch `type/id-slug`, or `type/slug` without a Spec, from `main`. The type is `feat`, `fix`, `refactor`, `test`, `docs`, or `chore`.
- **Verify** the result: see [Verification](#verification).
- **Deliver** with a pull request, after the checks pass and the team lead approves it.
  - Commit with Conventional Commits, for example `fix(auth): reject incorrect passwords (SC0001)`, and give the reason and the evidence.
  - Archive or delete the Spec. The Feature stays current. Add a new function to [Features](#features).
  - To release, set the version in the changelog and tag `main`. Then check sign-in and one booking in production.

Write each fact one time, in ASD-STE100 (Simplified Technical English), with one idea in each line.
If someone breaks a rule in six months, is that a fault? If it is not, write it in the Spec, in EARS. If it is, write it in its place:

| Fact | Place | Recommended syntax |
|---|---|---|
| For whom, and why | Description of the Feature | User story |
| Business rule | `Rule` in the Feature | RuleSpeak |
| One case | Scenario in the Feature | Given, When, Then |
| Limit of the system | [Requirements](#requirements) | EARS |
| Selection between alternatives | [Architecture](#architecture) | Decision and reason |

### Verification

- `bun test` and `vp run build` pass.
- A browser check of the changed functions passes.
- Each Scenario that changed is checked, and the evidence names its ID.
- The documents agree with the code: this file, the Feature, the [manual](MANUAL.md), the [changelog](CHANGELOG.md), the [board](BOARD.md), and the [findings](FINDINGS.md).
- Each file has a maximum of 100 instructions: lines with text, without headings, table headers, comments, code, and diagrams. The changelog and the archives have no maximum.
- If this file has more, move its largest section to `docs/PRODUCT.md`, `docs/PROGRAMMING.md`, or `docs/PROCESS.md`. Keep here one line of summary and one line with the link, and correct all links.
- If a different file has more, make it shorter, or divide the change or the function.
- Your report tells what changed, the evidence, what you did not check, and each decision that the team lead must confirm.

### Tracking

- The [board](BOARD.md) tells who does what now. Read the latest version when you start, and compare it with Git.
- Update it when you finish a step, when you cannot continue, and when a person must decide. Include it in the last commit of the change.
- Write each item in one line, `` `@name`: task ``, with a maximum of 10 items in each section. Only its owner changes an item.
- To delegate a task, add it to NEXT, and mention who must do it. When a person answers a QUESTION, delete it.
- The [Roadmap](ROADMAP.md) tells the goals. The team lead approves each change to them.
- When the measure of a goal is met, delete the goal, and write its result in the [changelog](CHANGELOG.md) in the same commit. If you discard it, give the reason in the commit.
- The [findings](FINDINGS.md) tell the problems that you could not correct. Delete each one after its correction passes verification.
